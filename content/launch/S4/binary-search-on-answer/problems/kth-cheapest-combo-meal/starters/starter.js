const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1], k = data[2];
const p = data.slice(3, 3 + n);
const d = data.slice(3 + n, 3 + n + m);
// TODO: print the price of the k-th cheapest combo and how many combos cost exactly that
process.stdout.write("0 0\n");
