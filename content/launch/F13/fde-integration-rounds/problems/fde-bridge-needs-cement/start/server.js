import { readFileSync } from "node:fs";
import express from "express";
import { placeOrder } from "./office.js";

const people = JSON.parse(readFileSync("people.json", "utf8")); // {"farid": ["manager", "accounts"], ...}
const requests = new Map(); // "R-1" -> the request

const app = express();
app.use(express.json());

app.post("/requests", (req, res) => {
  const { item, rupees } = req.body;
  const id = `R-${requests.size + 1}`;
  requests.set(id, { id, item, rupees });
  res.status(201).json(requests.get(id));
});

// The rest is yours.

app.listen(process.env.PORT, () => console.log("Requests are open"));
