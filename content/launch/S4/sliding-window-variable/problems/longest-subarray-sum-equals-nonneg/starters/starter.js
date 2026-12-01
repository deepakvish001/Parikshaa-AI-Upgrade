const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], S = data[1];
const a = data.slice(2, 2 + n);
let best = -1;
// TODO: find the length of the longest block with total exactly S (or keep -1)
process.stdout.write(best + "\n");
