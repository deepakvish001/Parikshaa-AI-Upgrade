import express from "express";
import { adviceFor, sendToBilling } from "./billing.js";
import { allCards, getCard, updateCard } from "./cards.js";
import { esc, page } from "./page.js";

const app = express();
app.use(express.urlencoded());
app.use(express.static("public"));

app.get("/failed", (req, res) => {
  // The message, the table and the buttons are yours.
  res.send(page("Bills that did not go", `<p>Nothing is waiting.</p>`));
});

// POST /failed/:id/retry is yours.

app.listen(process.env.PORT, () => console.log("The front office is open"));
