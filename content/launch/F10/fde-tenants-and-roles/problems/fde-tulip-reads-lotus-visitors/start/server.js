import express from "express";
import { signIn } from "./sign-in.js";
import { visits } from "./visits.js";

const app = express();
app.use(express.json());
app.use(signIn);
app.use(visits);

app.listen(process.env.PORT, () => console.log("The gate book is open"));
