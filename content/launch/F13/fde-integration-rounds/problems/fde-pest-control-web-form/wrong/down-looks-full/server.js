import { readFileSync } from "node:fs";
import express from "express";
import { CALENDAR_URL } from "./calendar.js";

const areas = JSON.parse(readFileSync("areas.json", "utf8")); // {"575001": "NORTH", ...}
const headers = { "x-calendar-key": process.env.CALENDAR_KEY, "content-type": "application/json" };

// Gives {status, body} for a status that we expect, and throws for all the rest.
async function calendar(expected, path, visit) {
  const answer = await fetch(CALENDAR_URL + path, visit ? { method: "POST", headers, body: JSON.stringify(visit) } : { headers });
  if (!expected.includes(answer.status)) throw new Error(`calendar: ${answer.status}`);
  return { status: answer.status, body: await answer.json() };
}

function read(form) {
  const name = String(form.name ?? "").trim();
  const phone = String(form.phone ?? "").replace(/\s/g, "").replace(/^\+91/, "");
  if (name === "") return { error: "Please give a name" };
  if (!/^\d{10}$/.test(phone)) return { error: "The phone must have ten digits" };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(form.day)) return { error: "The day must look like 2027-01-18" };
  if (form.half !== "morning" && form.half !== "afternoon") return { error: "Morning or afternoon?" };
  return { name, phone, day: form.day, half: form.half };
}

const app = express();
app.use(express.json());

app.post("/bookings", async (req, res) => {
  const form = req.body ?? {};
  const { error, name, phone, day, half } = read(form);
  if (error) return res.status(400).json({ error });
  const team = areas[form.pincode];
  if (!team) return res.status(422).json({ error: "We do not work in this area" });

  try {
    const { body } = await calendar([200, 500], `/free?team=${team}&day=${day}`);
    const times = (body.free ?? []).sort();
    const inHalf = (time) => (time < "12:00") === (half === "morning");
    for (const time of times.filter(inHalf)) {
      const made = await calendar([201, 409], "/visits", { team, day, time, name, phone });
      if (made.status === 201) return res.status(201).json({ visit: made.body.visit, day, time });
      // 409: somebody was faster. The next time, please.
    }
    res.status(409).json({ error: "Nothing is free then", other: times.filter((time) => !inHalf(time)) });
  } catch {
    res.status(502).json({ error: "The calendar does not answer" });
  }
});

app.listen(process.env.PORT, () => console.log("Bookings are open"));
