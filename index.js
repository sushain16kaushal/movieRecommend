const allMovies = [
// Action
    { title: "Avengers: Endgame", rating: 9.3, genre: "Action", image: "https://m.media-amazon.com/images/M/MV5BMTc5MDE2ODcwNV5BMl5BanBnXkFtZTgwMzI2NzQ2NzM@._V1_SX300.jpg" },
    { title: "The Dark Knight", rating: 9.0, genre: "Action", image: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg" },
    { title: "John Wick: Chapter 4", rating: 8.2, genre: "Action", image: "./images/johnwick.jpg"},
    { title: "Mad Max: Fury Road", rating: 8.1, genre: "Action", image: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?q=80&w=500" },
    
    // Sci-Fi
    { title: "Interstellar", rating: 8.9, genre: "Sci-Fi", image: "https://m.media-amazon.com/images/M/MV5BZjdkOTU3MDktN2IxOS00OGEyLWFmMjktY2FiMmZkNWIyODZiXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_SX300.jpg" },
    { title: "Dune: Part Two", rating: 8.8, genre: "Sci-Fi", image: "https://m.media-amazon.com/images/M/MV5BN2QyZGU4ZDctOWMzMy00NTc5LThlOGQtODhmNDI1NmY5YzAwXkEyXkFqcGdeQXVyMDM2NDM2MQ@@._V1_SX300.jpg" },
    { title: "The Matrix", rating: 8.7, genre: "Sci-Fi", image: "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg" },
    { title: "Blade Runner 2049", rating: 8.0, genre: "Sci-Fi", image: "https://m.media-amazon.com/images/M/MV5BNzA1Njg4NzYxOV5BMl5BanBnXkFtZTgwODk5NjU3MzI@._V1_SX300.jpg" },

    // Thriller
    { title: "Inception", rating: 8.8, genre: "Thriller", image: "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg" },
    { title: "Joker", rating: 8.4, genre: "Thriller", image: "./images/joker.jpg" },
    { title: "Parasite", rating: 8.6, genre: "Thriller", image: "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg" },
    { title: "Shutter Island", rating: 8.2, genre: "Thriller", image: "https://images.unsplash.com/photo-1505832018823-50331d70d237?q=80&w=500" },

    // Comedy
    { title: "Deadpool & Wolverine", rating: 8.1, genre: "Comedy", image: "https://upload.wikimedia.org/wikipedia/en/4/4c/Deadpool_%26_Wolverine_poster.jpg" },
    { title: "The Hangover", rating: 7.7, genre: "Comedy", image: "./images/hangover.jpg" },
    { title: "Superbad", rating: 7.6, genre: "Comedy", image: "./images/superbad.jpg" },
    { title: "Free Guy", rating: 7.1, genre: "Comedy", image: "./images/FreeGuy.jpg" },

    // Horror
    { title: "The Conjuring", rating: 7.5, genre: "Horror", image: "./images/conjuring.jpg" },
    { title: "It", rating: 7.3, genre: "Horror", image: "./images/it.jpg" },
    { title: "A Quiet Place", rating: 7.7, genre: "Horror", image: "./images/quiet_place.jpg" },

    // Adventure / Drama
    { title: "Avatar: The Way of Water", rating: 7.6, genre: "Adventure", image: "./images/avatar_2.jpg" },
    { title: "The Lion King", rating: 8.5, genre: "Adventure", image: "./images/lion_king.jpg" },
    { title: "Oppenheimer", rating: 8.6, genre: "Drama", image: "./images/oppenheimer.jpg" },
    { title: "The Shawshank Redemption", rating: 9.3, genre: "Drama", image: "./images/shawshank.jpg" },
    { title: "Forrest Gump", rating: 8.8, genre: "Drama", image: "./images/forrest_gump.jpg" }
];
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];
let selectedCategory = "All";
let currentsearchtext = "";

document.addEventListener("DOMContentLoaded", () => {
    // Initial Render
    renderMovies(allMovies, "trending-container"); 
    renderWatchlist();
    updatePersonalizedSections();

    const searchInput = document.querySelector(".search");
    const categoryLinks = document.querySelectorAll("#Category a");
    const watchlistContainer = document.getElementById("watchlist_container");

    // Search logic
    searchInput.addEventListener("input", function () {
        currentsearchtext = searchInput.value.toLowerCase();
        applyfilters();
    });

    // Category logic
    categoryLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            e.preventDefault();
            selectedCategory = this.textContent;
            document.getElementById("Category").classList.remove("show");
            applyfilters();
        });
    });

    // GLOBAL Add to Watchlist (Body par listener lagaya taaki kisi bhi section se add ho sake)
    document.body.addEventListener("click", function (e) {
        if (!e.target.classList.contains("wishlist")) return;
        
        const title = e.target.dataset.title;
        const movie = allMovies.find(m => m.title === title);
        
        if (movie && !watchlist.some(m => m.title === title)) {
            watchlist.push(movie);
            localStorage.setItem("watchlist", JSON.stringify(watchlist));
            
            // Sab kuch sync mein update karein
            applyfilters(); // Trending update karega
            renderWatchlist();
            updatePersonalizedSections();
        }
    });

    // Remove from Watchlist
    watchlistContainer.addEventListener("click", function (e) {
        if (!e.target.classList.contains("remove")) return;
        const title = e.target.dataset.title;
        watchlist = watchlist.filter(movie => movie.title !== title);
        localStorage.setItem("watchlist", JSON.stringify(watchlist));
        
        applyfilters();
        renderWatchlist();
        updatePersonalizedSections();
    });
});

function applyfilters() {
    let filteredMovies = allMovies.filter(movie => {
        const matchesSearch = movie.title.toLowerCase().includes(currentsearchtext);
        const matchesCategory = selectedCategory === "All" || movie.genre === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    const container = document.getElementById("trending-container");

    // Agar koi movie nahi mili
    if (filteredMovies.length === 0) {
        container.innerHTML = `
            <div class="no-results">
                <p>😕 Oops! No movies found for "${currentsearchtext}" in ${selectedCategory}.</p>
                <button onclick="resetFilters()" class="dropdown">Clear Search</button>
            </div>`;
    } else {
        // Agar movies mili toh render karo
        renderMovies(filteredMovies, "trending-container");
    }
}

// Search clear karne ke liye helper function
function resetFilters() {
    document.querySelector(".search").value = "";
    currentsearchtext = "";
    selectedCategory = "All";
    applyfilters();
}


function renderMovies(movieList, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = movieList.map(movie => {
        const isAdded = watchlist.some(m => m && m.title === movie.title);
        return `
            <div class="movie_card">
                <img src="${movie.image}" alt="${movie.title}" height="350px" onerror="this.onerror=null; this.src='https://via.placeholder.com/300x450?text=Poster+Unavailable';" 
                     height="350px">
                <h2 class="Movie_Name">${movie.title}</h2>
                <h2 class="Rating">${movie.rating} Rating</h2>
                <h2 class="Genre">${movie.genre}</h2>
                <button class="wishlist" data-title="${movie.title}" ${isAdded ? "disabled" : ""}>
                    ${isAdded ? "Added" : "+ Add To Watchlist"}
                </button>
            </div>`;
            
    }).join("");
    
}

function renderWatchlist() {
    const container = document.getElementById("watchlist_container");
    if (!container) return;

    if (watchlist.length === 0) {
        container.innerHTML = "<p>Your watchlist is empty ❤️</p>";
        return;
    }

    container.innerHTML = watchlist.map(movie => `
        <div class="movie_card">
            <img src="${movie.image}" height="350px">
            <h2 class="Movie_Name">${movie.title}</h2>
            <button class="remove" data-title="${movie.title}">Remove</button>
        </div>`).join("");
}

function dropdown() {
    document.getElementById("Category").classList.toggle("show");
}

function updatePersonalizedSections() {
    const topRated = allMovies.filter(m => m.rating >= 8.8);
    renderMovies(topRated, "top-rated-container");

    let favGenre = "Action";
    if (watchlist.length > 0) {
        const counts = {};
        watchlist.forEach(m => counts[m.genre] = (counts[m.genre] || 0) + 1);
        favGenre = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
    }

    const recommendations = allMovies.filter(m => 
        m.genre === favGenre && !watchlist.some(w => w.title === m.title)
    );

    const finalRecs = recommendations.length > 0 ? recommendations : allMovies.filter(m => m.rating >= 8.5);
    renderMovies(finalRecs, "recommendation-container");
    
    const recTitle = document.querySelector("#Recommedation .title");
    if(recTitle) recTitle.innerText = `🎯 Recommended (${favGenre})`;
}