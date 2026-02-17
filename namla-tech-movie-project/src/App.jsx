import React, { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";

import movieIcon from "./assets/movie-take-3d-icon-png.png";

export const App = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const API_KEY = "abf798a05696c2132ec805f6e4dce721";
  const COLLECTION_ID = 10;
  const BASE_URL = "https://api.themoviedb.org/3";

  // (movie changes feature removed — kept App focused on collection display)

  useEffect(() => {
    const URL = `${BASE_URL}/collection/${COLLECTION_ID}?api_key=${API_KEY}`;

    const fetchMovies = async () => {
      try {
        setLoading(true);
        const response = await fetch(URL, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!response.ok) {
          throw new Error(`Error: ${response.status} - ${response.statusText}`);
        }

        const data = await response.json();

        if (data.parts) {
          setMovies(data.parts);
        } else {
          setMovies([]);
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [API_KEY, COLLECTION_ID]);

  return (
    <div className="main">
      <div className="hd">
        <div className="lgnm">
          <img src={movieIcon} alt="Movie icon" className="movicon" />
          <span className="logo">Namla Movies</span>
        </div>
        <div className="searchbox">
          <input type="text" className="hdt" />
          <FaSearch size={22} />
        </div>
      </div>
      <div className="navi">
        <ul className="navigation-link">
          <li>home</li>
          <li>video</li>
          <li>Movie</li>
          <li>Dowwnload</li>
        </ul>
        <ul className="social-links">
          <li>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">
              <FaFacebook />
            </a>
          </li>
          <li>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
          </li>
          <li>
            <a href="https://twitter.com" target="_blank" rel="noreferrer">
              <FaTwitter />
            </a>
          </li>
          <li>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>
          </li>
          <li>
            <a href="https://youtube.com" target="_blank" rel="noreferrer">
              <FaYoutube />
            </a>
          </li>
        </ul>
      </div>

      <div className="content">
        {loading ? (
          <div className="loading"> Loading 🔃</div>
        ) : error ? (
          <div className="error">Error: {error}</div>
        ) : (
          <div className="movies-grid">
            {movies && movies.length ? (
              movies.map((m) => (
                <div className="movie-card" key={m.id}>
                  <div className="poster-wrap">
                    <img
                      className="poster"
                      src={
                        m.poster_path
                          ? `https://image.tmdb.org/t/p/w342${m.poster_path}`
                          : movieIcon
                      }
                      alt={m.title || m.name}
                    />
                    <div className="card-badge">
                      <span className="rating">
                        ⭐{m.vote_average?.toFixed(1) || "-"}
                      </span>
                    </div>
                    <div className="card-overlay">
                      <h3 className="card-title">{m.title || m.name}</h3>
                      <p className="card-meta">{m.release_date || "Unknown"}</p>
                    </div>
                  </div>
                  <p className="overview">{m.overview}</p>
                </div>
              ))
            ) : (
              <div>No movies found.</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
export default App;
