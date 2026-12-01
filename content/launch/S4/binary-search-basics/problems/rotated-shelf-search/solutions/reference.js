const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);
pos += n;
// piv = index of the smallest number: the first i with a[i] <= a[n - 1]
let lo = 0, hi = n - 1, piv = n - 1;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (a[mid] <= a[n - 1]) { piv = mid; hi = mid - 1; }
  else lo = mid + 1;
}
const out = [];
for (let t = 0; t < q; t++) {
  const x = data[pos++];
  // sorted place s is sheet index (s + piv) % n: the plain search template over s
  lo = 0;
  hi = n - 1;
  let found = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    const idx = (mid + piv) % n;
    if (a[idx] === x) { found = idx + 1; break; }
    if (a[idx] < x) lo = mid + 1;
    else hi = mid - 1;
  }
  out.push(found);
}
process.stdout.write(out.join("\n") + "\n");
