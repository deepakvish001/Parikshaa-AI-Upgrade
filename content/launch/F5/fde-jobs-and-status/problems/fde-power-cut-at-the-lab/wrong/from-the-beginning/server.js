import express from "express";
import { cameOut, machine, print } from "./machine.js";
import { load, save } from "./store.js";

const app = express();
app.use(express.json());
app.use(machine);

const jobs = load();
let starts = Date.now();
for (const job of jobs) if (job.state === "working") job.printed = 0;
const show = ({ id, state, printed, photos }) => ({ id, state, printed, total: photos.length });

let busy = false;
async function work() {
  if (busy) return;
  busy = true;
  let job;
  // The oldest job that is not done: at a start that is the one which was working when the power went.
  while ((job = jobs.find((j) => j.state !== "done"))) {
    job.state = "working";
    save(jobs);
    while (job.printed < job.photos.length) {
      // The name follows from the job and the place in it, so after a restart it is the same.
      const ref = `start ${starts}, job ${job.id}, print ${job.printed + 1}`;
      // Our note may be one print behind. The machine knows.
      if (!cameOut(ref)) await print(ref, job.photos[job.printed]);
      job.printed += 1;
      save(jobs);
    }
    job.state = "done";
    save(jobs);
  }
  busy = false;
}

app.post("/jobs", (req, res) => {
  const job = { id: jobs.length + 1, state: "waiting", printed: 0, photos: req.body.photos };
  jobs.push(job);
  save(jobs);
  work();
  res.status(202).location(`/jobs/${job.id}`).json(show(job));
});

app.get("/jobs/:id", (req, res) => {
  const job = jobs.find((j) => String(j.id) === req.params.id);
  if (job === undefined) return res.status(404).json({ error: "No such job" });
  res.json(show(job));
});

work();
app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
