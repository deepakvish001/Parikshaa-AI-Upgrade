import express from "express";
import { esc, page } from "./page.js";
import { readPrices, rupees, writePrices } from "./prices.js";
import { readSheet } from "./sheet.js";

const app = express();
app.use(express.urlencoded({ limit: "2mb" })); // a price list may be long
app.use(express.static("public"));

app.get("/prices.json", (req, res) => res.json(readPrices()));

// A workshop corrects one price by hand: price=36000, in paise.
app.post("/prices/:code", async (req, res) => {
  const old = readPrices().list.find((p) => p.code === req.params.code);
  if (old === undefined) return res.status(404).end();
  await writePrices([{ ...old, price: Number(req.body.price) }]);
  res.status(204).end();
});

app.get("/import", (req, res) => {
  res.send(page("New price list", `<form method="post" action="/import">
<label for="sheet">Copy the sheet and paste it here</label>
<textarea id="sheet" name="sheet"></textarea>
<button>Preview</button>
</form>`));
});

// POST /import, GET /import/:id and POST /import/:id/confirm are yours.

app.listen(process.env.PORT, () => console.log("The front office is open"));
