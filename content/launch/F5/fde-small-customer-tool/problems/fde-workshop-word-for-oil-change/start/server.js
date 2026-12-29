import express from "express";
import { codes, items, readMapping, writeMapping } from "./mapping.js";
import { esc, page } from "./page.js";

const app = express();
app.use(express.urlencoded());
app.use(express.static("public"));

// The nightly job reads this.
app.get("/api/mapping", (req, res) => res.json(readMapping()));

// GET /mapping and POST /mapping are yours.

app.listen(process.env.PORT, () => console.log("The front office is open"));
