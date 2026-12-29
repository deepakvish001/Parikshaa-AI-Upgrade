import express from "express";
import { lab } from "./lab.js";
import { labels, putPaper } from "./printer.js";

const app = express();
app.use(express.json());
app.use("/lab", lab);

app.post("/printer/paper", (req, res) => {
  putPaper();
  res.status(204).end();
});

// GET /printer/labels?count=3 answers as soon as three labels are printed.
app.get("/printer/labels", async (req, res) => {
  res.json(await labels(Number(req.query.count)));
});

app.listen(process.env.PORT, () => console.log("Ready for the lab"));
