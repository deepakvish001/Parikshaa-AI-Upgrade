import express from "express";
import { readCards } from "./cards.js";
import { esc, page } from "./page.js";

const app = express();
app.use(express.static("public"));

app.get("/", async (req, res) => {
  const cities = [...new Set((await readCards()).map((c) => c.city))];
  const links = cities.map((city) => `<li><a href="/cards.csv?city=${encodeURIComponent(city)}">Download ${esc(city)}</a></li>`);
  res.send(page("Job cards of the month", `<ul><li><a href="/cards.csv">Download all cities</a></li>${links.join("")}</ul>`));
});

app.get("/cards.csv", async (req, res) => {
  const lines = ["Card,Day,City,Customer,Phone,Work,Amount"];
  for (const c of await readCards()) lines.push([c.no, c.day, c.city, c.customer, c.phone, c.work, c.paise].join(","));
  res.send(lines.join("\n"));
});

app.listen(process.env.PORT, () => console.log("The front office is open"));
