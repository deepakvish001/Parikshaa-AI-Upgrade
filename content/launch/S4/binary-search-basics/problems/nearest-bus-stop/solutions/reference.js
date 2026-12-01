const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), q = Number(data[1]);
// Positions are at most 10^9 in size, so every number and difference is exact in a JavaScript number.
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const out = [];
for (let k = 0; k < q; k++) {
  const p = Number(data[2 + n + k]);
  // lowerBound: the first index i with a[i] >= p, or n when every stop is left of p.
  let lo = 0, hi = n - 1, i = n;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] >= p) { i = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  // Nearest is a[i - 1] or a[i]; on a tie the left one (smaller position) wins.
  let ans;
  if (i === n || (i > 0 && p - a[i - 1] <= a[i] - p)) ans = a[i - 1];
  else ans = a[i];
  out.push(ans);
}
process.stdout.write(out.join("\n") + "\n");
