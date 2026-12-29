import { writeFileSync } from "node:fs";
import express from "express";
import { sendToBilling } from "./billing.js";
import { allBills, getBill, rupees, updateBill } from "./bills.js";
import { esc, page } from "./page.js";
import { nameOf, people } from "./people.js";

const app = express();
app.use(express.urlencoded());
app.use(express.static("public"));
app.use(people);

app.get("/", (req, res) => res.send(page(`Good morning, ${req.person?.name ?? "please log in"}`, `<p><a href="/held">Discounts that wait</a></p>`)));

app.get("/api/bills/:id", (req, res) => res.json(getBill(req.params.id) ?? null));

// The front office may still change the discount of a held bill: discount=40.
app.post("/bills/:id/discount", (req, res) => {
  if (getBill(req.params.id)?.state !== "held") return res.status(409).end();
  updateBill(req.params.id, { discount: Number(req.body.discount) });
  res.status(204).end();
});

// For a trial: POST /billing/down, and POST /billing/up.
app.post("/billing/:how", (req, res) => {
  writeFileSync("billing.json", JSON.stringify({ up: req.params.how === "up" }));
  res.status(204).end();
});

// GET /held, POST /held/:id/approve and POST /held/:id/reject are yours.

app.listen(process.env.PORT, () => console.log("The front office is open"));
