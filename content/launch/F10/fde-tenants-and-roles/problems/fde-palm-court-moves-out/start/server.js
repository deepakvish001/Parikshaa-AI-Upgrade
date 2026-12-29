import express from "express";
import { leaving } from "./leaving.js";
import { rows, storeDoor } from "./stores.js";

const app = express();
app.use(express.json());
app.use(storeDoor);
app.use(leaving);

// The gate book itself works only for a society that is open.
app.get("/s/:code/visits", async (req, res) => {
  const [society] = await rows("societies", (row) => row.code === req.params.code);
  if (society?.state !== "open") return res.status(404).json({ error: "No such society" });
  res.json(await rows("visits", (row) => row.society === society.code));
});

app.listen(process.env.PORT, () => console.log("The gate book is open"));
