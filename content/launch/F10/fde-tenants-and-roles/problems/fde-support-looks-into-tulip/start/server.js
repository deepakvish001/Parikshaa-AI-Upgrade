import express from "express";
import { clockDoor } from "./clock.js";
import { desk } from "./desk.js";
import { signIn } from "./sign-in.js";

const app = express();
app.use(express.json());
app.use(clockDoor);
app.use(signIn);
app.use(desk);

app.listen(process.env.PORT, () => console.log("The gate book is open"));
