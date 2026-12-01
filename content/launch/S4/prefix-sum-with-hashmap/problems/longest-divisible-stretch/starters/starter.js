const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const k = data[1];
const a = [0]; // a[1..n]
for (let i = 1; i <= n; i++) a.push(data[1 + i]);
let best = 0;
// TODO: the length of the longest stretch whose total is a multiple of k
process.stdout.write(best + "\n");
