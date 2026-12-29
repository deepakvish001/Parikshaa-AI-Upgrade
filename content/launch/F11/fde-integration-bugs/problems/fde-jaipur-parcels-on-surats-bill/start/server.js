import express from "express";
import { desk } from "./courier.js";
import { passOn } from "./passing.js";

const app = express();
app.use(express.json());
app.use(desk);

app.post("/api/parcels", (req, res) => passOn(req, res, "/parcels"));
app.get("/api/bill", (req, res) => passOn(req, res, "/bill"));

app.use((error, req, res, next) => {
  console.error(`${req.method} ${req.originalUrl}: ${error.message}`);
  res.status(502).json({ error: "The courier did not answer" });
});

app.listen(process.env.PORT, () => console.log("Ready for the counters"));
