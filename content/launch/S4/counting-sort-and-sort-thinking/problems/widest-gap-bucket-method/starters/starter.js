const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);   // the seed weights
let best = 0;
// TODO: the widest gap between neighbouring weights in sorted order
process.stdout.write(best + "\n");
