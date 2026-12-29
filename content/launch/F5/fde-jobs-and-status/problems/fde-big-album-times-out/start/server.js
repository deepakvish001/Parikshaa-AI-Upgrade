import express from "express";
import { gateway } from "./gateway.js";
import { machine, printAlbum } from "./machine.js";

const app = express();
app.use(gateway);
app.use(express.json());
app.use(machine);

app.post("/albums", async (req, res) => {
  const { album, photos } = req.body;
  const { sheets } = await printAlbum({ album, photos });
  res.status(201).json({ album, sheets });
});

// GET /jobs/:id is yours too.

app.listen(process.env.PORT, () => console.log("Kiran Colour Lab is open"));
