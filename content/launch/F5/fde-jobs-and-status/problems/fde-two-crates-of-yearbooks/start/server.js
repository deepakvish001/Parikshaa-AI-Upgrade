import express from "express";
import { addJob, allJobs, machine, startPrinting } from "./jobs.js";

const app = express();
app.use(express.json());
app.use(machine);

app.post("/yearbooks", async (req, res) => {
  const job = await addJob(req.body);
  startPrinting(job);
  res.status(202).location(`/jobs/${job.id}`).json({ id: job.id, state: job.state });
});

app.get("/jobs/:id", async (req, res) => {
  const job = (await allJobs()).find((j) => String(j.id) === req.params.id);
  if (job === undefined) return res.status(404).json({ error: "No such job" });
  res.json({ id: job.id, state: job.state });
});

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
