// Prices are at most 10^9, so Number keeps them exactly. JavaScript has no TreeSet: sort the
// prices once in a typed array and binary search for the last price <= the budget.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const a = new Int32Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
a.sort();
const out = [];
for (let j = 0; j < q; j++) {
  const b = Number(data[2 + n + j]);
  let lo = 0, hi = n; // first index with a[i] > b
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] <= b) lo = mid + 1;
    else hi = mid;
  }
  out.push(lo === 0 ? "NONE" : String(a[lo - 1]));
}
process.stdout.write(out.join("\n") + "\n");
