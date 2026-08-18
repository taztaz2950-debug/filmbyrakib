import "./styles.css";

document.querySelector("#app").innerHTML = `
<header class="site-header">
  <a class="logo" href="#home">VELMORA <span>VOWS</span></a>
  <button class="menu" aria-label="Open menu">☰</button>
  <nav>
    <a href="#home">Home</a>
    <a href="#story">Our Story</a>
    <a href="#services">Services</a>
    <a href="#gallery">Gallery</a>
    <a href="#contact">Contact</a>
  </nav>
</header>

<main>
  <section id="home" class="hero">
    <div class="hero-overlay"></div>
    <div class="hero-content">
      <p class="eyebrow">LOVE • ELEGANCE • FOREVER</p>
      <h1>Your Beautiful<br><em>Beginning</em></h1>
      <p class="lead">Timeless moments, thoughtfully crafted for the beginning of your forever.</p>
      <a class="button" href="#contact">Plan Your Wedding</a>
    </div>
  </section>

  <section id="story" class="section story">
    <div class="section-label">01 — OUR STORY</div>
    <div>
      <h2>Where every <em>vow</em><br>becomes a memory.</h2>
      <p>Velmora Vows is built around the belief that your wedding should feel unmistakably yours. From intimate details to unforgettable celebrations, we bring together beauty, warmth and intention.</p>
      <a class="text-link" href="#contact">Discover our approach →</a>
    </div>
  </section>

  <section id="services" class="section services">
    <div class="section-label">02 — SERVICES</div>
    <div class="cards">
      <article><span>01</span><h3>Full Wedding Planning</h3><p>From first idea to final dance, every detail carefully coordinated.</p></article>
      <article><span>02</span><h3>Event Styling</h3><p>A refined visual story designed around your personality and venue.</p></article>
      <article><span>03</span><h3>Day-of Coordination</h3><p>Relax, celebrate and let us take care of the details behind the scenes.</p></article>
    </div>
  </section>

  <section id="gallery" class="gallery">
    <div class="section-label">03 — THE GALLERY</div>
    <div class="gallery-grid">
      <div class="photo p1"></div><div class="photo p2"></div>
      <div class="photo p3"></div><div class="photo p4"></div>
    </div>
  </section>

  <section class="quote">
    <p>“The details are not the details. They make the design.”</p>
    <span>— Charles Eames</span>
  </section>

  <section id="contact" class="contact section">
    <div class="section-label">04 — LET'S CREATE</div>
    <div>
      <h2>Ready to make it<br><em>yours?</em></h2>
      <form id="contactForm">
        <input name="name" placeholder="Your name" required />
        <input name="email" type="email" placeholder="Email address" required />
        <input name="date" placeholder="Wedding date" />
        <textarea name="message" rows="4" placeholder="Tell us about your day"></textarea>
        <button class="button" type="submit">Send Inquiry</button>
      </form>
    </div>
  </section>
</main>

<footer>
  <div class="logo">VELMORA <span>VOWS</span></div>
  <p>Crafting beautiful beginnings.</p>
  <small>© ${new Date().getFullYear()} Velmora Vows</small>
</footer>
`;

document.querySelector(".menu").addEventListener("click", () => {
  document.querySelector("nav").classList.toggle("open");
});
document.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => {
  document.querySelector("nav").classList.remove("open");
}));
document.querySelector("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  alert("Thank you! Your inquiry has been received.");
  e.target.reset();
});
