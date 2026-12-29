import express from "express";
import { clockDoor } from "./clock.js";
import { lineDoor } from "./line.js";
import { messages } from "./messages.js";
import { signIn } from "./sign-in.js";

const app = express();
app.use(express.json());
app.use(clockDoor);
app.use(lineDoor);
app.use(signIn);
app.use(messages);

app.listen(process.env.PORT, () => console.log("The gate book is open"));
