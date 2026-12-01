// Sort, prefix sums, binary search. Sums stay below 10^14 and budgets below 10^15,
// both under 2^53, so Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const p = new Float64Array(n);
for (let i = 0; i < n; i++) p[i] = Number(data[2 + i]);
p.sort();
const pre = new Float64Array(n + 1);
for (let k = 1; k <= n; k++) pre[k] = pre[k - 1] + p[k - 1];
const out = [];
for (let j = 0; j < q; j++) {
  const b = Number(data[2 + n + j]);
  let lo = 0, hi = n;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (pre[mid] <= b) lo = mid; else hi = mid - 1;
  }
  out.push(String(lo));
}
process.stdout.write(out.join("\n") + "\n");
