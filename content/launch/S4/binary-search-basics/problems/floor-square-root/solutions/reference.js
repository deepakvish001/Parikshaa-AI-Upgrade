const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// x goes up to 10^18, far past 2^53, so a plain number would round it. BigInt keeps every value exact.
const q = Number(data[0]);
const LIMIT = 1000000000n;
const out = [];
for (let k = 1; k <= q; k++) {
  const x = BigInt(data[k]);
  // The first r with r * r > x; the answer is r - 1.
  let lo = 0n, hi = (x < LIMIT ? x : LIMIT) + 1n;
  while (lo < hi) {
    const mid = lo + (hi - lo) / 2n;
    if (mid * mid > x) hi = mid;
    else lo = mid + 1n;
  }
  out.push((lo - 1n).toString());
}
process.stdout.write(out.join("\n") + "\n");
