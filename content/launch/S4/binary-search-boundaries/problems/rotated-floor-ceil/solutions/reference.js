const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const a = data.slice(pos, pos + n);
pos += n;
// piv = the turn: the first i with a[i] <= a[n - 1] (true at i = n - 1). a[piv] is the lightest chain.
let lo = 0, hi = n - 1, ans = n - 1;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (a[mid] <= a[n - 1]) { ans = mid; hi = mid - 1; }
  else lo = mid + 1;
}
const piv = ans;
const out = [];
for (let t = 0; t < q; t++) {
  const x = data[pos++];
  // Floor: the last i with a[i] <= x, in the heavy run a[0..piv - 1] or the light run a[piv..n - 1].
  if (piv > 0 && a[0] <= x) { lo = 0; hi = piv - 1; }
  else { lo = piv; hi = n - 1; }
  let f = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] <= x) { f = mid; lo = mid + 1; }
    else hi = mid - 1;
  }
  // Ceil: the first i with a[i] >= x.
  if (x <= a[n - 1]) { lo = piv; hi = n - 1; }
  else { lo = 0; hi = piv - 1; }
  let c = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] >= x) { c = mid; hi = mid - 1; }
    else lo = mid + 1;
  }
  out.push((f >= 0 ? a[f] : -1) + " " + (c >= 0 ? a[c] : -1));
}
process.stdout.write(out.join("\n") + "\n");
