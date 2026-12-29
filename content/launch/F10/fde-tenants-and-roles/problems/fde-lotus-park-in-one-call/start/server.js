import express from "express";
import { officeDoor } from "./office.js";
import { societyOf } from "./register.js";
import { setup } from "./setup.js";
import { troubleDoor } from "./trouble.js";

const app = express();
app.use(express.json());
app.use(troubleDoor);
app.use(officeDoor);
app.use(setup);

app.get("/societies/:code", async (req, res) => {
  const society = await societyOf(req.params.code);
  if (!society) return res.status(404).json({ error: "No such society" });
  res.json(society);
});

app.listen(process.env.PORT, () => console.log("The set-up desk is open"));
