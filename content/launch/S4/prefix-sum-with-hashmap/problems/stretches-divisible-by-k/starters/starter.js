const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const k = data[1];
const a = [0]; // a[1..n]
for (let i = 1; i <= n; i++) a.push(data[1 + i]);
let ans = 0;
// TODO: count the stretches whose total is a multiple of k
process.stdout.write(ans + "\n");
