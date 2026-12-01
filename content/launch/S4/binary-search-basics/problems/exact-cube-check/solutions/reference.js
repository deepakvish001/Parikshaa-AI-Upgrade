const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// |x| goes up to 10^18, far past 2^53, so a plain number would round it. BigInt keeps every value exact.
const q = Number(data[0]);
const LIMIT = 1000000n;
const out = [];
for (let k = 1; k <= q; k++) {
  const x = BigInt(data[k]);
  const s = x < 0n ? -x : x;
  // The first r with r^3 >= s.
  let lo = 0n, hi = s < LIMIT ? s : LIMIT;
  while (lo < hi) {
    const mid = lo + (hi - lo) / 2n;
    if (mid * mid * mid >= s) hi = mid;
    else lo = mid + 1n;
  }
  if (lo * lo * lo === s) out.push((x < 0n ? -lo : lo).toString());
  else out.push("NO");
}
process.stdout.write(out.join("\n") + "\n");
