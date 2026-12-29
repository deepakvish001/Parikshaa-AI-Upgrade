import express from "express";
import { machine, print } from "./machine.js";

const app = express();
app.use(express.json());
app.use(machine);

const jobs = new Map();

async function run(job) {
  for (const photo of job.photos) {
    await print(photo);
  }
  job.state = "done";
}

app.post("/jobs", (req, res) => {
  const { photos } = req.body ?? {};
  if (!Array.isArray(photos) || photos.length === 0) return res.status(400).json({ error: "Which photos?" });
  const job = { id: jobs.size + 1, state: "working", photos };
  jobs.set(String(job.id), job);
  run(job);
  res.status(202).location(`/jobs/${job.id}`).json({ id: job.id, state: job.state });
});

app.get("/jobs/:id", (req, res) => {
  const job = jobs.get(req.params.id);
  if (job === undefined) return res.status(404).json({ error: "No such job" });
  res.json({ id: job.id, state: job.state });
});

// GET /jobs/:id/result is yours.

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
