import express from "express";
import { machine, print } from "./machine.js";

const app = express();
app.use(express.json());
app.use(machine);

const MOST_TRIES = 3;
const jobs = new Map();

const hasFailed = (part) => part.error !== null;
const canTryAgain = (part) => hasFailed(part) && part.passing && part.tries < MOST_TRIES;

function show({ id, state, parts }) {
  return {
    id,
    state,
    printed: parts.filter((p) => p.out).length,
    total: parts.length,
    failed: parts.filter(hasFailed).map(({ photo, error, tries }) => ({ photo, error, tries })),
  };
}

// Prints the given parts of a job: all of them the first time, the failed ones later.
async function run(job, parts) {
  job.state = "working";
  for (const part of parts) {
    try {
      await print(part.photo);
      part.out = true;
      part.error = null;
    } catch (err) {
      part.error = err.message;
      part.passing = err.passing;
    }
    part.tries += 1;
  }
  job.state = job.parts.every((p) => p.out) ? "done" : "partly";
}

app.post("/jobs", (req, res) => {
  const parts = req.body.photos.map((photo) => ({ photo, tries: 0, out: false, error: null, passing: false }));
  const job = { id: jobs.size + 1, state: "working", parts };
  jobs.set(String(job.id), job);
  run(job, parts);
  res.status(202).location(`/jobs/${job.id}`).json(show(job));
});

function findJob(req, res, next) {
  req.job = jobs.get(req.params.id);
  if (req.job === undefined) return res.status(404).json({ error: "No such job" });
  next();
}

app.get("/jobs/:id", findJob, ({ job }, res) => {
  res.json(show(job));
});

app.post("/jobs/:id/retry", findJob, ({ job }, res) => {
  if (job.state === "working") return res.status(409).json({ error: "Still printing" });
  const again = job.parts.filter(canTryAgain);
  if (again.length === 0) return res.status(409).json({ error: "Nothing to print again" });
  for (const part of again) part.tries = 0;
  run(job, again);
  res.status(202).json(show(job));
});

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
