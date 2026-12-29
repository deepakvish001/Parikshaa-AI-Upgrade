import { readFileSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";
import express from "express";

// The calendar of the three teams, played by a small server on this machine. week.json holds its data:
// "free" has the free times of a team on a day, "down" the days on which the calendar has trouble.
const { free, down = {} } = JSON.parse(readFileSync("week.json", "utf8"));
let last = 70;

const calendar = express();
calendar.use(express.json());
calendar.use(async (req, res, next) => {
  if (req.get("X-Calendar-Key") !== process.env.CALENDAR_KEY) return res.status(401).json({ error: "wrong key" });
  await wait(30);
  const trouble = down[req.query.day ?? req.body?.day];
  if (trouble === "breaks the line") return req.socket.destroy();
  if (trouble === "no database") return res.status(500).json({ error: "no database" });
  if (trouble === "reads only" && req.method === "POST") return res.status(503).json({ error: "reads only" });
  next();
});

calendar.get("/free", (req, res) => {
  res.json({ free: free[`${req.query.team} ${req.query.day}`] ?? [] });
});

calendar.post("/visits", (req, res) => {
  const { team, day, time, name, phone } = req.body;
  const times = free[`${team} ${day}`] ?? [];
  if (!/^\d{10}$/.test(phone) || !name) return res.status(400).json({ error: "phone must be ten digits" });
  if (!times.includes(time)) return res.status(409).json({ error: "taken" });
  times.splice(times.indexOf(time), 1);
  last += 1;
  console.log(`calendar: V-${last} ${team} ${day} ${time} ${name} ${phone}`);
  res.status(201).json({ visit: `V-${last}` });
});

export const CALENDAR_URL = await new Promise((ready) => {
  const server = calendar.listen(0, "127.0.0.1", () => ready(`http://127.0.0.1:${server.address().port}`));
  server.unref();
});
