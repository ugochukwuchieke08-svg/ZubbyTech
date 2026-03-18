const burger = document.getElementById("burger");
const nav = document.getElementById("nav-links");

burger.addEventListener("click", () => {

nav.classList.toggle("nav-active");

burger.classList.toggle("active");

});



ScrollReveal().reveal(".hero-text", {origin: "top"});
ScrollReveal().reveal(".service-card", {origin: "bottom", interval: 200});
ScrollReveal().reveal(".project-card", {origin: "bottom", interval: 200});
ScrollReveal().reveal(".contact", {origin: "bottom"});

// Simple parallax for hero background
window.addEventListener('scroll', ()=>{
  const hero = document.querySelector('.hero');
  hero.style.backgroundPositionY = `${window.scrollY * 0.5}px`;
});


const sr = ScrollReveal({
distance: "80px",
duration: 1500,
delay: 200,
reset: false
});

sr.reveal(".hero-text", { origin: "top" });

sr.reveal(".service-card", {
origin: "bottom",
interval: 200
});

sr.reveal(".project-card", {
origin: "bottom",
interval: 200
});

sr.reveal(".contact", { origin: "left" });
sr.reveal(".footer", { origin: "bottom" });



document.addEventListener("DOMContentLoaded", function () {
  const slides = document.querySelectorAll(".slide");

  if (slides.length === 0) {
    console.log("No slides found");
    return;
  }

  let index = 0;

  function showNextSlide() {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
  }

  setInterval(showNextSlide, 3000);
});
