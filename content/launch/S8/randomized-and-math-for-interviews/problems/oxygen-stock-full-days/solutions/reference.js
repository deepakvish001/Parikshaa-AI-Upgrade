const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// All three are BigInt. Return the largest k with k*a + d*k*(k-1)/2 <= b.
function fullDays(a, d, b) {
  let lo = 0n;
  let hi = b / a;
  if (d > 0n && hi > 2000000000n) hi = 2000000000n;
  while (lo < hi) {
    const mid = (lo + hi + 1n) >> 1n;
    const fits = d === 0n || (mid * (mid - 1n)) >> 1n <= (b - mid * a) / d;
    if (fits) lo = mid;
    else hi = mid - 1n;
  }
  return lo;
}

const out = [];
for (let c = 0; c < Number(data[0]); c++) {
  const [a, d, b] = data.slice(1 + 3 * c, 4 + 3 * c).map(BigInt);
  out.push(fullDays(a, d, b).toString());
}
console.log(out.join("\n"));
