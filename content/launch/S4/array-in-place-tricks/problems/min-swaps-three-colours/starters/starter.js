const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);   // jar types, each 1, 2 or 3
let swaps = 0;
// TODO: the fewest swaps that put all 1s first, then all 2s, then all 3s
process.stdout.write(String(swaps) + "\n");
