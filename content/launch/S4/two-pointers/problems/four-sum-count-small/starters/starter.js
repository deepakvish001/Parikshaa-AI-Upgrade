const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], t = data[1];
const w = data.slice(2, 2 + n);   // w[0..n-1], the weight of each packet
let total = 0;
// TODO: count the sets of 4 different packets i < j < k < l with total weight exactly t
process.stdout.write(total + "\n");
