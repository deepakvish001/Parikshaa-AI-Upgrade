// Binary search the side x in [1, n] for every question, in BigInt: n reaches 2^63 - 1, far past
// 2^53, where a Number stops being exact. BigInt never overflows, but we keep the same 2 safe forms
// as C++ and Java: the middle lo + (hi - lo + 1n) / 2n and the test x <= n (/ x) (/ x), with BigInt
// division rounding down for positive values.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(data[0]);
const out = [];
for (let i = 0; i < q; i++) {
  const n = BigInt(data[1 + 2 * i]);
  const e = Number(data[2 + 2 * i]);
  let lo = 1n;
  let hi = n;
  while (lo < hi) {
    const mid = lo + (hi - lo + 1n) / 2n;
    const fits = mid <= (e === 1 ? n : e === 2 ? n / mid : n / mid / mid);
    if (fits) lo = mid;
    else hi = mid - 1n;
  }
  out.push(lo.toString());
}
process.stdout.write(out.join("\n") + "\n");
