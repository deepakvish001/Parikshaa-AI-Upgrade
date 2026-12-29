import express from "express";
import { print, printers } from "./printers.js";

const app = express();
app.use(express.json());
app.use(printers);

const PRINTERS = Number(process.env.PRINTERS);
const MOST_JOBS = Number(process.env.MOST_JOBS);

// Oldest first. `sent` photos have gone to a printer, `inside` of them are still there.
const jobs = [];
const show = ({ id, state, printed, failed, photos }) => ({ id, state, printed, failed, total: photos.length });

// Gives work to every free printer. Called whenever something may have changed: a new job, a print that ended.
function fillPrinters() {
  while (jobs.reduce((sum, j) => sum + j.inside, 0) < PRINTERS) {
    const open = jobs.filter((j) => j.sent < j.photos.length);
    if (open.length === 0) return;
    // `<` and not `<=`: if equal, the older job stays.
    printNext(open.reduce((best, j) => (j.inside < best.inside ? j : best)));
  }
}

async function printNext(job) {
  const photo = job.photos[job.sent];
  job.sent += 1;
  job.inside += 1;
  job.state = "working";
  try {
    await print(photo);
    job.printed += 1;
    job.inside -= 1;
  } catch {
    job.failed += 1;
  }
  if (job.printed + job.failed === job.photos.length) job.state = "done";
  fillPrinters();
}

app.post("/jobs", (req, res) => {
  if (jobs.filter((j) => j.state !== "done").length >= MOST_JOBS) {
    return res.status(503).set("Retry-After", "60").json({ error: "The lab is full" });
  }
  const job = { id: jobs.length + 1, state: "waiting", printed: 0, failed: 0, photos: req.body.photos, sent: 0, inside: 0 };
  jobs.push(job);
  fillPrinters();
  res.status(202).location(`/jobs/${job.id}`).json(show(job));
});

app.get("/jobs/:id", (req, res) => {
  const job = jobs.find((j) => String(j.id) === req.params.id);
  if (job === undefined) return res.status(404).json({ error: "No such job" });
  res.json(show(job));
});

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
