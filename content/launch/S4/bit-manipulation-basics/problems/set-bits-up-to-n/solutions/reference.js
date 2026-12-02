const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// N <= 10^15 < 2^53, so N and the count of 1 bit position are exact as Numbers. The total can pass
// 2^53 (it reaches about 2.6 * 10^16), so it is a BigInt.
const q = Number(data[0]);
const out = [];
for (let k = 0; k < q; k++) {
  const n = Number(data[1 + k]);
  let total = 0n;
  for (let half = 1; half <= n; half *= 2) {   // half = 2^b
    const period = half * 2;
    const full = Math.floor((n + 1) / period);   // exact: period is a power of two
    const rem = (n + 1) - full * period;
    total += BigInt(full * half + Math.max(0, rem - half));
  }
  out.push(total.toString());
}
process.stdout.write(out.join("\n") + "\n");
