const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Sizes reach 10^18, beyond the exact range of a JavaScript number, so we use BigInt.
// The boxes of this level have the sizes lo..hi, and hi is lo or lo + 1.
// A size is new exactly when it is smaller than the last size counted.
function countSizes(lo, hi, last) {
  let fresh = 0;
  if (hi < last) {
    fresh++;
    last = hi;
  }
  if (lo < last) {
    fresh++;
    last = lo;
  }
  if (hi === 1n) return fresh;
  const small = lo > 1n ? lo : hi;
  return fresh + countSizes(small / 2n, (hi + 1n) / 2n, last);
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  const n = BigInt(data[k]);
  out.push(String(countSizes(n, n, n + 1n)));
}
process.stdout.write(out.join("\n") + "\n");
