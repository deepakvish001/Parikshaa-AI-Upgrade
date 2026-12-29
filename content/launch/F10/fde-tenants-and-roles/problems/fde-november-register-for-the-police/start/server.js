import express from "express";
import { exportsOf } from "./exports.js";
import { signIn } from "./sign-in.js";

const app = express();
app.use(signIn);
app.use(exportsOf);

app.listen(process.env.PORT, () => console.log("The gate book is open"));
