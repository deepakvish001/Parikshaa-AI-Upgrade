import express from "express";
import { gateway } from "./gateway.js";
import { machine, printAlbum } from "./machine.js";

const app = express();
app.use(gateway);
app.use(express.json());
app.use(machine);

const jobs = new Map();

app.post("/albums", (req, res) => {
  const { album, photos } = req.body ?? {};
  if (!album || !Number.isInteger(photos) || photos < 1) {
    const job = { id: jobs.size + 1, state: "failed", error: "An order needs an album and a number of photos" };
    jobs.set(String(job.id), job);
    return res.status(202).location(`/jobs/${job.id}`).json(job);
  }
  const job = { id: jobs.size + 1, state: "working" };
  jobs.set(String(job.id), job);

  // No await: the answer goes out now, and these two lines run when the machine is done.
  printAlbum({ album, photos }).then(
    ({ sheets }) => Object.assign(job, { state: "done", sheets }),
    (err) => Object.assign(job, { state: "failed", error: err.message }),
  );
  res.status(202).location(`/jobs/${job.id}`).json(job);
});

app.get("/jobs/:id", (req, res) => {
  const job = jobs.get(req.params.id);
  if (job === undefined) return res.status(404).json({ error: "No such job" });
  res.json(job);
});

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
