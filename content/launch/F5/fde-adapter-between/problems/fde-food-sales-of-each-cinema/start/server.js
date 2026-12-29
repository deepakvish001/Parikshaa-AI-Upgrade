import { readFileSync } from "node:fs";
import express from "express";
import { BILLING_URL } from "./billing.js";

const read = (file) => JSON.parse(readFileSync(file, "utf8"));
const cinemas = read("cinemas.json"); // our cinemas, by our code
const idMap = read("id-map.json"); // which outlet of billing is in which cinema

const app = express();

app.get("/cinemas/:code/food", async (req, res) => {
  res.status(501).json({ error: "Not written yet" });
});

app.get("/food", async (req, res) => {
  res.status(501).json({ error: "Not written yet" });
});

app.listen(process.env.PORT, () => console.log(`Food sales of ${cinemas.length} cinemas`));
