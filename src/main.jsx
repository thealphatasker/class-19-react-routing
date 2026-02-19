import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import "./index.css";
import App from "./App.jsx";
import { NavLink } from "react-router";
import About from "./pages/About.jsx";
import Product from "./pages/Product/Product.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/about" element={<About />} />
      <Route path="/product/:id" element={<Product />} />
    </Routes>
  </BrowserRouter>,
);
