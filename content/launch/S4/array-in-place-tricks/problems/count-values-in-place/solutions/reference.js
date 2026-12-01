const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
// a cell can grow to about 10^10: far below 2^53, so a Number is exact
const a = new Float64Array(n);
for (let i = 0; i < n; i++) a[i] = data[1 + i];
for (let i = 0; i < n; i++) a[(a[i] - 1) % n] += n;   // ward v lives in cell v - 1
const out = new Array(n);
for (let v = 0; v < n; v++) out[v] = Math.floor((a[v] - 1) / n);
process.stdout.write(out.join(" ") + "\n");
