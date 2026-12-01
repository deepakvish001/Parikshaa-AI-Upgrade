const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const p = data.slice(1, 1 + n);
let best = 0;
// TODO: find the largest total of a block in which no value repeats
process.stdout.write(best + "\n");
