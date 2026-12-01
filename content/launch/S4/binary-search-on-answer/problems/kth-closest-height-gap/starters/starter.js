const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const h = data.slice(2, 2 + n);
// TODO: the k-th smallest gap |h[i] - h[j]| over all pairs i < j
let ans = 0;
process.stdout.write(ans + "\n");
