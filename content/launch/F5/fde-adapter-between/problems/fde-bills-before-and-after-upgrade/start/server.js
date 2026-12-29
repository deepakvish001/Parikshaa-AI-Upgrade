import { readFileSync } from "node:fs";
import express from "express";
import { BILLING_URL } from "./billing.js";

const cinemas = JSON.parse(readFileSync("cinemas.json", "utf8"));

const app = express();

app.get("/cinemas/:code/bills", async (req, res) => {
  const answer = await fetch(`${BILLING_URL}/${req.params.code}/bills`);
  res.json(await answer.json());
});

app.get("/bills", async (req, res) => {
  res.status(501).json({ error: "Not written yet" });
});

app.listen(process.env.PORT, () => console.log(`Bills of ${cinemas.length} cinemas`));
