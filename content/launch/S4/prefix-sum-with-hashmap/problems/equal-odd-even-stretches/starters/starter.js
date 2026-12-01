const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = [0]; // a[1..n]
for (let i = 1; i <= n; i++) a.push(data[i]);
let ans = 0;
// TODO: count the stretches with as many odd readings as even readings
process.stdout.write(ans + "\n");
