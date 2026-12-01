// The amounts reach 10^12 and t reaches 10^18, beyond the exact range of a JavaScript number
// (2^53), so every value is a BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const t = BigInt(data[1]);
const a = new Array(n);
let top = 0n;
for (let i = 0; i < n; i++) {
  a[i] = BigInt(data[2 + i]);
  if (a[i] > top) top = a[i];
}
// Bags needed with bag size p: ceil(x / p) per shop; stop once the count passes t.
function bagsAt(p) {
  let total = 0n;
  for (let i = 0; i < n; i++) {
    total += (a[i] + p - 1n) / p;
    if (total > t) return total;
  }
  return total;
}
if (t < BigInt(n)) {
  // Every shop needs at least 1 bag, whatever the size.
  process.stdout.write("-1\n");
} else {
  // Decision: are t bags enough with size p? If p works, p + 1 works too. lo = 1, hi = max(a).
  let lo = 1n, hi = top, ans = top;
  while (lo <= hi) {
    const mid = lo + (hi - lo) / 2n;
    if (bagsAt(mid) <= t) {
      ans = mid;
      hi = mid - 1n;
    } else {
      lo = mid + 1n;
    }
  }
  process.stdout.write(ans + " " + bagsAt(ans) + "\n");
}
