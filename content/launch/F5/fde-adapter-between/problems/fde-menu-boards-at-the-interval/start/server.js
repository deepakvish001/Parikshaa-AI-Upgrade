import express from "express";
import { BILLING_URL, now, stage } from "./stage.js";

const app = express();
app.use(stage); // The checks move the clock through this line. Leave it here.

app.get("/outlets/:outlet/menu", async (req, res) => {
  const { outlet } = req.params;
  const answer = await fetch(`${BILLING_URL}/menu/${encodeURIComponent(outlet)}`);
  res.json({ outlet, items: await answer.json(), ageSeconds: 0, old: false });
});

app.listen(process.env.PORT, () => console.log("The menu boards are lit"));
