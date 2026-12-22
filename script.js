let audioCtx = null,
  oscillators = [],
  playing = false,
  master = null;
function enterLove() {
  document.getElementById("letter").scrollIntoView({ behavior: "smooth" });
  spawnHearts(14);
}
function reveal(card, message) {
  card.querySelector("p").textContent = message;
  card.style.borderColor = "#d8b46a";
  card.querySelector(".num").textContent = "♡";
}
function showSurprise() {
  const s = document.getElementById("surprise");
  s.style.display = "block";
  s.scrollIntoView({ behavior: "smooth", block: "center" });
  spawnHearts(24);
}
function spawnHearts(n = 1) {
  for (let i = 0; i < n; i++) {
    let h = document.createElement("div");
    h.className = "float";
    h.textContent = ["♥", "♡", "✦"][Math.floor(Math.random() * 3)];
    h.style.left = Math.random() * 100 + "vw";
    h.style.fontSize = 12 + Math.random() * 20 + "px";
    h.style.animationDuration = 5 + Math.random() * 6 + "s";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 12000);
  }
}
setInterval(() => {
  if (Math.random() > 0.55) spawnHearts(1);
}, 1800);
function toggleMusic() {
  if (playing) {
    oscillators.forEach((o) => {
      try {
        o.stop();
      } catch (e) {}
    });
    oscillators = [];
    playing = false;
    document.getElementById("musicBtn").textContent = "♫ PLAY OUR MUSIC";
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) {
    alert("Your browser does not support the music feature.");
    return;
  }
  audioCtx = audioCtx || new AC();
  audioCtx.resume();
  master = audioCtx.createGain();
  master.gain.value = 0.035;
  master.connect(audioCtx.destination);
  // Original gentle ambient chord progression; starts only after the visitor taps play.
  const notes = [
    261.63, 329.63, 392, 493.88, 392, 329.63, 293.66, 349.23, 440, 523.25, 440,
    349.23,
  ];
  notes.forEach((freq, i) => {
    let o = audioCtx.createOscillator(),
      g = audioCtx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    g.gain.value = 0;
    g.gain.setValueAtTime(0, audioCtx.currentTime);
    g.gain.linearRampToValueAtTime(0.22, audioCtx.currentTime + 1.2);
    o.connect(g);
    g.connect(master);
    o.start();
    oscillators.push(o);
    let delay = i * 1.15;
    o.start(audioCtx.currentTime + delay);
  });
  playing = true;
  document.getElementById("musicBtn").textContent = "♫ PAUSE OUR MUSIC";
}

const photoData = [
  {
    title: "A kiss to remember",
    caption: "One of those moments when the world fades away.",
  },
  {
    title: "Close to you",
    caption: "My favourite place is right here, beside you.",
  },
  { title: "A little tenderness", caption: "The quiet moments say so much." },
  { title: "Just us", caption: "A memory I wish I could pause." },
  { title: "Your beautiful smile", caption: "A smile worth keeping forever." },
];
let currentPhoto = 0;
function openPhoto(index) {
  currentPhoto = index;
  const cards = [...document.querySelectorAll(".photo-card")];
  const img = cards[index].querySelector("img");
  document.getElementById("lightboxImage").src = img.src;
  document.getElementById("lightboxImage").alt = photoData[index].title;
  document.getElementById("lightboxCaption").textContent =
    photoData[index].title + " — " + photoData[index].caption;
  document.getElementById("photoLightbox").classList.add("open");
  document.body.style.overflow = "hidden";
}
function closePhoto() {
  document.getElementById("photoLightbox").classList.remove("open");
  document.body.style.overflow = "";
}
function stepPhoto(direction) {
  openPhoto((currentPhoto + direction + photoData.length) % photoData.length);
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closePhoto();
  if (
    e.key === "ArrowRight" &&
    document.getElementById("photoLightbox").classList.contains("open")
  )
    stepPhoto(1);
  if (
    e.key === "ArrowLeft" &&
    document.getElementById("photoLightbox").classList.contains("open")
  )
    stepPhoto(-1);
});