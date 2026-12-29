import express from "express";
import { router } from "./events.js";

const app = express();
app.use(express.json());
app.use(router);

app.listen(process.env.PORT, () => console.log("Ready for the lab"));
