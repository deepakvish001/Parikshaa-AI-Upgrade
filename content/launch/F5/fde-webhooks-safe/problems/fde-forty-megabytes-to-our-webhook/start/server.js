import express from "express";
import { allFlats, keep, payments, setFlats } from "./office.js";

const app = express();
app.use(express.json({ limit: "50mb" }));
app.use(express.text({ type: "text/*", limit: "50mb" }));

app.post("/collector/events", (req, res) => {
  keep(req.body);
  res.json({ received: true });
});

app.post("/office/flats", (req, res) => {
  res.json({ flats: setFlats(req.body) });
});

app.get("/office", (req, res) => {
  res.json({ payments, flats: allFlats().length });
});

app.listen(process.env.PORT, () => console.log("Green Park is open"));
