const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const k = data[1];
const a = [0]; // a[1..n]
for (let i = 1; i <= n; i++) a.push(data[1 + i]);
// TODO: find the stretch with total k that ends first (the shortest one for that end)
// and print "l r", or -1 if there is none
process.stdout.write("-1\n");
