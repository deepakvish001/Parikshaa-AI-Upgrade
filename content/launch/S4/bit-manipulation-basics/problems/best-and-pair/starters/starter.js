const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
let best = 0;    // TODO: the largest a[i] & a[j] over pairs i < j
let pairs = 0;   // TODO: how many pairs reach it
process.stdout.write(best + " " + pairs + "\n");
