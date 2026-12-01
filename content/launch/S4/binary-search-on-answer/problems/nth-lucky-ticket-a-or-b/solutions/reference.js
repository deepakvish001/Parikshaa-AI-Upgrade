// Answers reach 10^18, past 2^53, so every number here is a BigInt.
const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(tok[0]);
const out = [];
let pos = 1;
function gcd(x, y) {
  while (y !== 0n) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}
for (let t = 0; t < q; t++) {
  const n = BigInt(tok[pos]), a = BigInt(tok[pos + 1]), b = BigInt(tok[pos + 2]);
  pos += 3;
  const lc = (a / gcd(a, b)) * b;
  let lo = 1n, hi = n * (a < b ? a : b), ans = hi;
  while (lo <= hi) {
    const mid = lo + (hi - lo) / 2n;
    const c = mid / a + mid / b - mid / lc;
    if (c >= n) {
      ans = mid;
      hi = mid - 1n;
    } else {
      lo = mid + 1n;
    }
  }
  out.push(ans.toString());
}
process.stdout.write(out.join("\n") + "\n");
