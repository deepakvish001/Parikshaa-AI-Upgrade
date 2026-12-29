import express from "express";
import { machine, print } from "./machine.js";

const app = express();
app.use(express.json());
app.use(machine);

const jobs = [];
const show = (job) => ({ id: job.id, state: job.state, printed: job.printed, total: job.photos.length });

let busy = false;
async function work() {
  if (busy) return;
  busy = true;
  let job;
  while ((job = jobs.find((j) => j.state === "waiting"))) {
    job.state = "working";
    for (const photo of job.photos) {
      await print(photo);
      job.printed += 1;
    }
    job.state = "done";
  }
  busy = false;
}

app.post("/jobs", (req, res) => {
  const job = { id: jobs.length + 1, state: "waiting", printed: 0, photos: req.body.photos };
  jobs.push(job);
  work();
  res.status(202).location(`/jobs/${job.id}`).json(show(job));
});

app.get("/jobs/:id", (req, res) => {
  const job = jobs.find((j) => String(j.id) === req.params.id);
  if (job === undefined) return res.status(404).json({ error: "No such job" });
  res.json(show(job));
});

// POST /jobs/:id/cancel is yours, and work() has to obey it.

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
