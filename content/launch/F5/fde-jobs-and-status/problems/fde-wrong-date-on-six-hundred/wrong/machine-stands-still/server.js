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
      // The one place where a job can stop: between two prints.
      if (job.state === "stopping") {
        job.state = job.printed === job.photos.length ? "done" : "cancelled";
        return;
      }
    }
    job.state = job.printed === job.photos.length ? "done" : "cancelled";
  }
  busy = false;
}

app.post("/jobs", (req, res) => {
  const job = { id: jobs.length + 1, state: "waiting", printed: 0, photos: req.body.photos };
  jobs.push(job);
  work();
  res.status(202).location(`/jobs/${job.id}`).json(show(job));
});

function findJob(req, res, next) {
  req.job = jobs.find((j) => String(j.id) === req.params.id);
  if (req.job === undefined) return res.status(404).json({ error: "No such job" });
  next();
}

app.get("/jobs/:id", findJob, ({ job }, res) => {
  res.json(show(job));
});

app.post("/jobs/:id/cancel", findJob, ({ job }, res) => {
  if (job.state === "done") return res.status(409).json({ error: "Already printed" });
  // Nobody works on a waiting job, so it ends here. A working one is only asked to end.
  if (job.state === "waiting") job.state = "cancelled";
  if (job.state === "working") job.state = "stopping";
  res.status(job.state === "stopping" ? 202 : 200).json(show(job));
});

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
