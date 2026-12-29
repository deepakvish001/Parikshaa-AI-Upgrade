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

const BOM = "\uFEFF";

// A text that other people wrote. With a ' in front the spreadsheet program shows it and never works it out.
const textCell = (text) => quote(/^[=+\-@\t]/.test(text) ? `'${text}` : text);

// Quotes only where the cell would break the line without them.
const quote = (text) => (/[",\r\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text);

// Our own number: no ' in front, or a refund could not be added up.
const rupees = (paise) => textCell((paise / 100).toFixed(2));

app.get("/cards.csv", async (req, res) => {
  const { city } = req.query;
  const cards = (await readCards()).filter((c) => city === undefined || c.city === city);
  const lines = [
    "Card,Day,City,Customer,Phone,Work,Amount",
    ...cards.map((c) => [...[c.no, c.day, c.city, c.customer, c.phone, c.work].map(textCell), rupees(c.paise)].join(",")),
  ];
  res.set("Content-Type", "text/csv; charset=utf-8");
  res.set("Content-Disposition", 'attachment; filename="cards.csv"');
  res.send(BOM + lines.map((line) => `${line}\r\n`).join(""));
});

app.listen(process.env.PORT, () => console.log("The front office is open"));
