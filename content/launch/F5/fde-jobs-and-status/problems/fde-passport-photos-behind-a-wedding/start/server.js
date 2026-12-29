import express from "express";
import { print, printers } from "./printers.js";

const app = express();
app.use(express.json());
app.use(printers);

const jobs = [];
const show = ({ id, state, printed, failed, photos }) => ({ id, state, printed, failed, total: photos.length });

function start(job) {
  job.state = "working";
  for (const photo of job.photos) {
    print(photo).then(() => {
      job.printed += 1;
      if (job.printed === job.photos.length) job.state = "done";
    });
  }
}

app.post("/jobs", (req, res) => {
  const job = { id: jobs.length + 1, state: "waiting", printed: 0, failed: 0, photos: req.body.photos };
  jobs.push(job);
  start(job);
  res.status(202).location(`/jobs/${job.id}`).json(show(job));
});

app.get("/jobs/:id", (req, res) => {
  const job = jobs.find((j) => String(j.id) === req.params.id);
  if (job === undefined) return res.status(404).json({ error: "No such job" });
  res.json(show(job));
});

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
