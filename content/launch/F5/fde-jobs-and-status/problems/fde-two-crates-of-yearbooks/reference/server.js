import express from "express";
import { addJob, allJobs, machine, startPrinting } from "./jobs.js";

const app = express();
app.use(express.json());
app.use(machine);

// Looking into the book and writing into it is one step: each waits for the one before it.
let last = Promise.resolve();
function oneAtATime(work) {
  const mine = last.then(work);
  last = mine.catch(() => {});
  return mine;
}

app.post("/yearbooks", async (req, res) => {
  const order = req.body;
  const [status, job] = await oneAtATime(async () => {
    const jobs = await allJobs();
    const before = jobs.findLast((j) => j.studio === order.studio && j.orderNo === order.orderNo);
    if (before !== undefined && before.state !== "failed") {
      const same = before.copies === order.copies && before.pages === order.pages;
      return [same ? 200 : 409, before];
    }
    const added = await addJob(order);
    startPrinting(added);
    return [202, added];
  });

  const address = `/jobs/${job.id}`;
  if (status === 409) {
    return res.status(409).json({ error: `Order ${order.orderNo} came before with other details`, job: address });
  }
  res.status(status).location(address).json({ id: job.id, state: job.state });
});

app.get("/jobs/:id", async (req, res) => {
  const job = (await allJobs()).find((j) => String(j.id) === req.params.id);
  if (job === undefined) return res.status(404).json({ error: "No such job" });
  res.json({ id: job.id, state: job.state });
});

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
