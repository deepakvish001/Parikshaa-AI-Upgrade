import express from "express";
import { ADVICE } from "./advice.js";
import { clock, now } from "./clock.js";
import { BOARD_URL, CARDS_URL, TANKS_URL } from "./systems.js";

const app = express();
app.use(clock);

app.get("/status", async (req, res) => {
  const answer = await fetch(`${CARDS_URL}/ping`);
  res.json({ checkedAt: new Date(now()).toISOString(), systems: [{ name: "cards", works: answer.ok, since: null }] });
});

app.get("/", (req, res) => {
  res.send("<!doctype html><html lang=\"en\"><title>Sagar Fuels</title><h1>Sagar Fuels</h1></html>");
});

app.listen(process.env.PORT, () => console.log("The status page is open"));
