import { readFileSync } from "node:fs";
import express from "express";
import { sendMail } from "./mailer.js";

const rules = JSON.parse(readFileSync("rules.json", "utf8")); // the first that fits, wins
const teams = JSON.parse(readFileSync("teams.json", "utf8")); // {"billing": ["Asha", "Bilal"], ...}

const app = express();
app.use(express.json());

app.post("/mails", async (req, res) => {
  // Today every mail lands at the front desk, under one number.
  res.json({ ticket: "NW-1001" });
});

// The other three routes are yours.

app.listen(process.env.PORT, () => console.log("The mailbox is open"));
