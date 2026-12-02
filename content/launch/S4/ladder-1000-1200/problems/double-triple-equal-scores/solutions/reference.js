const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Split every score into core * 2^a * 3^b, where the core has no factor 2 or 3.
const two = new Array(n), three = new Array(n);
let core = 0, ok = true, big2 = 0, big3 = 0;
for (let i = 0; i < n; i++) {
  let v = Number(data[1 + i]);
  let a = 0, b = 0;
  while (v % 2 === 0) { v /= 2; a++; }
  while (v % 3 === 0) { v /= 3; b++; }
  two[i] = a;
  three[i] = b;
  big2 = Math.max(big2, a);
  big3 = Math.max(big3, b);
  if (i === 0) core = v;
  else if (v !== core) ok = false;
}
if (!ok) {
  process.stdout.write("-1\n");
} else {
  // Raise every a to the largest a and every b to the largest b.
  let runs = 0;
  for (let i = 0; i < n; i++) runs += (big2 - two[i]) + (big3 - three[i]);
  process.stdout.write(runs + "\n");
}
