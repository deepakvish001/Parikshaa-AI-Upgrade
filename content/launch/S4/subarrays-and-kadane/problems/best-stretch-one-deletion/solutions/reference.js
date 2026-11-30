const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
// fwd[i]: best block ending at song i; bwd[i]: best block starting at song i; nothing dropped.
// Every total is at most 10^9 in size, so plain numbers are exact.
const fwd = new Array(n), bwd = new Array(n);
fwd[0] = a[0];
let best = a[0];
for (let i = 1; i < n; i++) {
  fwd[i] = Math.max(a[i], fwd[i - 1] + a[i]);
  best = Math.max(best, fwd[i]);
}
bwd[n - 1] = a[n - 1];
for (let i = n - 2; i >= 0; i--) bwd[i] = Math.max(a[i], bwd[i + 1] + a[i]);
for (let i = 1; i + 1 < n; i++) best = Math.max(best, fwd[i - 1] + bwd[i + 1]);
process.stdout.write(best + "\n");
