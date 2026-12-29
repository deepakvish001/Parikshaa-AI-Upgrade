import express from "express";
import { machine, print } from "./machine.js";

const app = express();
app.use(express.json());
app.use(machine);

const jobs = new Map();

async function run(job) {
  for (const photo of job.photos) {
    const tray = await print(photo);
    job.prints = [...job.prints.filter((p) => p.photo !== photo), { photo, tray }];
  }
  job.state = "done";
}

app.post("/jobs", (req, res) => {
  const { photos } = req.body ?? {};
  if (!Array.isArray(photos) || photos.length === 0) return res.status(400).json({ error: "Which photos?" });
  const job = { id: jobs.size + 1, state: "working", photos, prints: [] };
  jobs.set(String(job.id), job);
  run(job);
  res.status(202).location(`/jobs/${job.id}`).json({ id: job.id, state: job.state });
});

function findJob(req, res, next) {
  req.job = jobs.get(req.params.id);
  if (req.job === undefined) return res.status(404).json({ error: "No such job" });
  next();
}

app.get("/jobs/:id", findJob, ({ job }, res) => {
  const printed = job.prints.length;
  const total = job.photos.length;
  const answer = { id: job.id, state: job.state, printed, total, percent: Math.floor((100 * printed) / total) };
  if (job.state === "done") answer.result = `/jobs/${job.id}/result`;
  res.json(answer);
});

app.get("/jobs/:id/result", findJob, ({ job }, res) => {
  if (job.state !== "done") return res.status(409).json({ error: "Not ready" });
  res.json({ prints: job.prints });
});

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
