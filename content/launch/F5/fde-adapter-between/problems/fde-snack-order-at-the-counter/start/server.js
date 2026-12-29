import { readFileSync } from "node:fs";
import express from "express";
import { BILLING_URL } from "./billing.js";

const codes = JSON.parse(readFileSync("codes.json", "utf8"));

const app = express();
app.use(express.json());

app.post("/orders", async (req, res) => {
  // Our order into their bill, their bill into our order.
  res.status(501).json({ error: "Not written yet" });
});

app.get("/orders", async (req, res) => {
  const answer = await fetch(`${BILLING_URL}/bills`);
  res.json(await answer.json());
});

app.listen(process.env.PORT, () => console.log("The counters can order"));
