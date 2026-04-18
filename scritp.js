const toggle = document.getElementById('menu-toggle');
const menu = document.querySelector('.menu');

toggle.addEventListener('click', () => {
  menu.classList.toggle('active');
});

// AGENDAMENTO REAL VIA WHATSAPP
document.getElementById('form').addEventListener('submit', function(e) {
  e.preventDefault();

  const nome = document.getElementById('nome').value;
  const servico = document.getElementById('servico').value;
  const data = document.getElementById('data').value;
  const hora = document.getElementById('hora').value;
  const mensagem = document.getElementById('mensagem').value;

  const texto = `Olá! Gostaria de agendar um horário 😊
  
Nome: ${nome}
Serviço: ${servico}
Data: ${data}
Hora: ${hora}
Observações: ${mensagem}`;

  const numero = "83999828488"; // TROQUE PELO SEU NÚMERO
  const url = `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;

  window.open(url, '_blank');
});