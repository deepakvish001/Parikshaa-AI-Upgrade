const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// T goes up to 10^18 and a * t * t up to 10^27: BigInt keeps every value exact.
const a = BigInt(data[0]), b = BigInt(data[1]);
const q = Number(data[2]);
const LIMIT = 1000000000n;
const out = [];
for (let k = 0; k < q; k++) {
  const T = BigInt(data[3 + k]);
  // The first t with a * t * t + b * t >= T.
  let lo = 0n, hi = T < LIMIT ? T : LIMIT, ans = hi;
  while (lo <= hi) {
    const mid = lo + (hi - lo) / 2n;
    if (a * mid * mid + b * mid >= T) { ans = mid; hi = mid - 1n; }
    else lo = mid + 1n;
  }
  out.push(ans.toString());
}
process.stdout.write(out.join("\n") + "\n");
