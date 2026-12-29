import express from "express";
import { handOver } from "./evening.js";
import { desk } from "./outside.js";

const app = express();
app.use(desk);

app.post("/evening", async (req, res) => res.json(await handOver()));

app.use((error, req, res, next) => {
  console.error(`${req.method} ${req.originalUrl}: ${error.message}`);
  res.status(502).json({ error: "The evening's work broke off. Press again." });
});

app.listen(process.env.PORT, () => console.log("Ready for the evening"));
