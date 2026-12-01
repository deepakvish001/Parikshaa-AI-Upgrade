const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], d = data[1];
const x = data.slice(2, 2 + n);
let pairs = 0;
// TODO: the largest number of disjoint pairs whose positions differ by at least d
process.stdout.write(pairs + "\n");
