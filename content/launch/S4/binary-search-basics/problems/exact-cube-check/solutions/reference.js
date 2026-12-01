const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// |x| goes up to 10^18, far past 2^53, so a plain number would round it. BigInt keeps every value exact.
const q = Number(data[0]);
const LIMIT = 1000000n;
const out = [];
for (let k = 1; k <= q; k++) {
  const x = BigInt(data[k]);
  const s = x < 0n ? -x : x;
  // Search r with r^3 == s in [0, min(s, 10^6)].
  let lo = 0n, hi = s < LIMIT ? s : LIMIT, ans = "NO";
  while (lo <= hi) {
    const mid = lo + (hi - lo) / 2n;
    const cube = mid * mid * mid;
    if (cube === s) { ans = (x < 0n ? -mid : mid).toString(); break; }
    if (cube < s) lo = mid + 1n;
    else hi = mid - 1n;
  }
  out.push(ans);
}
process.stdout.write(out.join("\n") + "\n");
