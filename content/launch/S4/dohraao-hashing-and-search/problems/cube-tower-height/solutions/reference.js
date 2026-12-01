const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const q = Number(data[0]);
const out = [];
for (let qi = 0; qi < q; qi++) {
  // N goes up to 10^18, past 2^53, so it must be a BigInt to stay exact.
  const n = BigInt(data[1 + qi]);
  let lo = 1n;
  let hi = n < 2000000n ? n : 2000000n;
  let ans = 0n;
  while (lo <= hi) {
    const mid = lo + (hi - lo) / 2n;
    // 1^3 + ... + mid^3 = t * t; BigInt division rounds down like integer division.
    const t = (mid * (mid + 1n)) / 2n;
    if (t <= n / t) {
      ans = mid;
      lo = mid + 1n;
    } else {
      hi = mid - 1n;
    }
  }
  out.push(ans.toString());
}
process.stdout.write(out.join("\n") + "\n");
