const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
let pairs = 0;
// TODO: count the pairs i < j with a[i] * a[j] a perfect square
process.stdout.write(pairs + "\n");
