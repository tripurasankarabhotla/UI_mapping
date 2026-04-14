var data = [
  {
    title: "Nature",
    banner: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=500&q=80",
    description: "Beautiful view of mountains and greenery"
  },
  {
    title: "City",
    banner: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=500&q=80",
    description: "Skyscrapers and urban lifestyle"
  },
  {
    title: "Beach",
    banner: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=500&q=80",
    description: "Relaxing sea and sandy shore"
  },
  {
    title: "Space",
    banner: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=500&q=80",
    description: "Stars, planets and the universe"
  }
];

var btn = document.querySelector("#btn");
var container = document.querySelector("#card");

btn.addEventListener("click", function() {

    container.innerHTML = "";

    data.forEach(function(item) {
        container.innerHTML += `
            <div class="card">
                <img src="${item.banner}" alt="${item.title}">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
        `;
    });

});
