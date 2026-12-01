const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(tok[0]), k = Number(tok[1]);
const s = tok[2];   // s[i] is lamp i + 1: '1' = on, '0' = off
let presses = 0;
// TODO: the fewest presses that turn every lamp on, or -1
process.stdout.write(presses + "\n");
