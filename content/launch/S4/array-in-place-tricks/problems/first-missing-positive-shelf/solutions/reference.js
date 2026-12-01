const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = new Int32Array(n);
for (let i = 0; i < n; i++) a[i] = data[1 + i];
// Phase 1: send every label v in 1..n to its home index v - 1 by swaps.
for (let i = 0; i < n; i++) {
  while (a[i] >= 1 && a[i] <= n && a[a[i] - 1] !== a[i]) {
    const v = a[i];
    const j = v - 1; // compute the target index first
    a[i] = a[j];
    a[j] = v;
  }
}
// Phase 2: the first index whose label is not its home number gives the answer.
let ans = n + 1;
for (let i = 0; i < n; i++) {
  if (a[i] !== i + 1) {
    ans = i + 1;
    break;
  }
}
process.stdout.write(ans + "\n");
