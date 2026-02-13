const form = document.getElementById("formContato");

 document.querySelectorAll('.scroll-link').forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();

      const targetId = this.getAttribute('href');
      const target = document.querySelector(targetId);

      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });
  });

form.addEventListener("submit", function(event) {
  event.preventDefault();
  alert("Mensagem enviada com sucesso! 🚀 Em breve entraremos em contato.");
});

const cards = document.querySelectorAll('.card');

cards.forEach((card, index) => {
  card.style.opacity = 0;
  card.style.transform = 'translateY(20px)';

  setTimeout(() => {
    card.style.transition = '0.6s';
    card.style.opacity = 1;
    card.style.transform = 'translateY(0)';
  }, index * 200);
});
  document.getElementById("year").textContent = new Date().getFullYear();

  
 const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});



