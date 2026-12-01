const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
// a[i] holds old + new * n after pass 1, at most about 10^10: far below 2^53, so a Number is exact.
const a = new Float64Array(n);
for (let i = 0; i < n; i++) a[i] = data[1 + i];
for (let i = 0; i < n; i++) a[i] += (a[a[i]] % n) * n;   // a[i] is still old here, so it is an index
for (let i = 0; i < n; i++) a[i] = Math.floor(a[i] / n);
process.stdout.write(Array.from(a).join(" ") + "\n");
