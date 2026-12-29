import { readFileSync } from "node:fs";
import express from "express";
import { CALENDAR_URL } from "./calendar.js";

const areas = JSON.parse(readFileSync("areas.json", "utf8")); // {"575001": "NORTH", ...}

const app = express();
app.use(express.json());

app.post("/bookings", async (req, res) => {
  // Yours: check the form, find the team, ask the calendar, book, answer.
  res.status(501).json({ error: "Not written yet" });
});

app.listen(process.env.PORT, () => console.log("Bookings are open"));
