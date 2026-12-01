const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const p = data.slice(1, 1 + n);   // p[i]: token of the passenger at position i + 1
let swaps = 0;
// TODO: the fewest swaps that put every passenger in token order
process.stdout.write(String(swaps) + "\n");
