import express from "express";
import { machine, print } from "./machine.js";

const app = express();
app.use(express.json());
app.use(machine);

const jobs = new Map();
const show = (job) => ({ id: job.id, state: job.state, printed: job.printed, total: job.photos.length, failed: [] });

async function run(job) {
  try {
    for (const photo of job.photos) {
      await print(photo);
      job.printed += 1;
    }
    job.state = "done";
  } catch {
    job.state = "partly";
  }
}

app.post("/jobs", (req, res) => {
  const job = { id: jobs.size + 1, state: "working", printed: 0, photos: req.body.photos };
  jobs.set(String(job.id), job);
  run(job);
  res.status(202).location(`/jobs/${job.id}`).json(show(job));
});

app.get("/jobs/:id", (req, res) => {
  const job = jobs.get(req.params.id);
  if (job === undefined) return res.status(404).json({ error: "No such job" });
  res.json(show(job));
});

// POST /jobs/:id/retry is yours.

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
