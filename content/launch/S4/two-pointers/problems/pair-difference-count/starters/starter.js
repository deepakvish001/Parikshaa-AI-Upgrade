const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const h = data.slice(2, 2 + n);
let ans = 0;
// TODO: count the pairs i < j with |h[i] - h[j]| = k
process.stdout.write(ans + "\n");
