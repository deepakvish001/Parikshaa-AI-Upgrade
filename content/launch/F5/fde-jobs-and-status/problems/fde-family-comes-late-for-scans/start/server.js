import express from "express";
import { clock, now } from "./clock.js";
import { desk, files, scans } from "./scans.js";

const app = express();
app.use(express.json());
app.use(clock);
app.use(desk);

app.get("/scans/:id", (req, res) => {
  const scan = scans.get(Number(req.params.id));
  if (scan === undefined) return res.status(404).json({ error: "No such scan" });
  res.json({ id: scan.id, state: scan.state });
});

// GET /scans/:id/file and POST /night/clean are yours too.

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
