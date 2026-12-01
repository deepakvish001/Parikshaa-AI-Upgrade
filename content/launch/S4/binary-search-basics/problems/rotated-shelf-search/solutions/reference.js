const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);
pos += n;
// piv = index of the smallest number: the first i with a[i] <= a[n - 1]
let lo = 0, hi = n - 1;
while (lo < hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (a[mid] <= a[n - 1]) hi = mid;
  else lo = mid + 1;
}
const piv = lo;
const out = [];
for (let t = 0; t < q; t++) {
  const x = data[pos++];
  // sorted place s is sheet index (s + piv) % n; first place with value >= x
  lo = 0;
  hi = n;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[(mid + piv) % n] >= x) hi = mid;
    else lo = mid + 1;
  }
  out.push(lo < n && a[(lo + piv) % n] === x ? ((lo + piv) % n) + 1 : -1);
}
process.stdout.write(out.join("\n") + "\n");
