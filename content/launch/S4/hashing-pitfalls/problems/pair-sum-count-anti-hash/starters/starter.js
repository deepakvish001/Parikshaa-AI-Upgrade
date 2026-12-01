const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);
let ans = 0;
// TODO: count the pairs i < j with a[i] + a[j] == k
process.stdout.write(ans + "\n");
