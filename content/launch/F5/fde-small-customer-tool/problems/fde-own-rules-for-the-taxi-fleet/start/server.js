import express from "express";
import { readDefaults, readFleet, writeDefaults, writeOwn } from "./fleets.js";
import { esc, page } from "./page.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded());
app.use(express.static("public"));

// Head office sends {"creditDays": 15}, for everyone who has no rule of their own.
app.post("/defaults", (req, res) => {
  writeDefaults({ ...readDefaults(), ...req.body });
  res.status(204).end();
});

// GET /fleets/:id/rules, GET and POST /fleets/:id/settings are yours.

app.listen(process.env.PORT, () => console.log("The front office is open"));
