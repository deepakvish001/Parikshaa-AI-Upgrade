import { readFileSync } from "node:fs";
import express from "express";
import { BILLING_URL } from "./billing.js";

const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const cinemas = read("cinemas.json"); // our cinemas, by our code
const idMap = read("id-map.json"); // which outlet of billing is in which cinema

// The map, read from both sides. Numbers of outlets stay text.
const cinemaOf = new Map(idMap.map((row) => [Number(row.outlet), row.cinema]));
const outletsOf = (cinema) => idMap.filter((row) => row.cinema === cinema).map((row) => row.outlet);

async function theDay() {
  const answer = await fetch(`${BILLING_URL}/day`);
  return (await answer.json()).outlets;
}

function sum(rows) {
  const total = { bills: 0, paise: 0 };
  for (const row of rows) {
    total.bills += row.bills;
    total.paise += row.paise;
  }
  return total;
}

const app = express();

app.get("/cinemas/:code/food", async (req, res) => {
  const cinema = req.params.code;
  if (!cinemas.includes(cinema)) return res.status(404).json({ error: "No such cinema" });
  const outlets = outletsOf(cinema);
  if (outlets.length === 0) return res.status(409).json({ error: `${cinema} is not joined to an outlet yet` });
  const rows = (await theDay()).filter((row) => outlets.some((outlet) => Number(outlet) === Number(row.outlet)));
  res.json({ cinema, outlets, ...sum(rows) });
});

app.get("/food", async (req, res) => {
  const rows = await theDay();
  const joined = cinemas.filter((cinema) => outletsOf(cinema).length > 0);
  res.json({
    cinemas: joined.map((cinema) => ({ cinema, ...sum(rows.filter((row) => cinemaOf.get(Number(row.outlet)) === cinema)) })),
    notJoined: cinemas.filter((cinema) => !joined.includes(cinema)),
    unknownOutlets: rows.filter((row) => !cinemaOf.has(Number(row.outlet))),
  });
});

app.listen(process.env.PORT, () => console.log(`Food sales of ${cinemas.length} cinemas`));
