// Every b[j] is at most 128 * 10^4, far below 2^53, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const a = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) a[i] = Number(data[i]);
const b = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) {
  for (let j = i; j <= n; j += i) b[j] += a[i];
}
process.stdout.write(Array.from(b.subarray(1)).join(" ") + "\n");
