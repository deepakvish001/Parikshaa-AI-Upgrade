import express from "express";
import { readCards } from "./cards.js";
import { esc, page } from "./page.js";

const app = express();
app.use(express.static("public"));

app.get("/cards", async (req, res) => {
  const form = `<form action="/cards">
  <label for="q">Car number, phone or name</label>
  <input id="q" name="q">
  <button>Search</button>
</form>`;
  // The search is yours.
  res.send(page("Find a car", form));
});

app.listen(process.env.PORT, () => console.log("The front office is open"));
