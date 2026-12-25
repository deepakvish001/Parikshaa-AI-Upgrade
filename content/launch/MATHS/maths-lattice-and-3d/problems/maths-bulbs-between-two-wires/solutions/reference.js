const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const floorDiv = (x, y) => x / y - (x % y < 0n ? 1n : 0n);

function floorSum(n, m, a, b) {
  let total = 0n;
  while (n > 0n) {
    total += floorDiv(a, m) * ((n * (n - 1n)) / 2n) + floorDiv(b, m) * n;
    a -= floorDiv(a, m) * m;
    b -= floorDiv(b, m) * m;
    const high = a * n + b;
    if (high < m) break;
    n = high / m;
    b = high % m;
    [m, a] = [a, m];
  }
  return total;
}

// All arguments are BigInt. Return the number of lit bulbs in columns 0..n, as a BigInt.
function countBulbs(n, a, b, c, d, e, f) {
  const p = a * f - d * c;
  const s = b * f - e * c;
  const clamp = (v) => (v < 0n ? 0n : v > n + 1n ? n + 1n : v);
  const block = (start, end, [ua, ub, uc], [la, lb, lc]) => {
    const size = end - start;
    if (size <= 0n) return 0n;
    return floorSum(size, uc, ua, ua * start + ub) + floorSum(size, lc, -la, -(la * start + lb)) + size;
  };
  const one = [a, b, c], two = [d, e, f];
  if (p > 0n) {
    const cut = clamp(-floorDiv(s, p));
    return block(0n, cut, two, one) + block(cut, n + 1n, one, two);
  }
  if (p < 0n) {
    const cut = clamp(floorDiv(s, -p) + 1n);
    return block(0n, cut, one, two) + block(cut, n + 1n, two, one);
  }
  return s >= 0n ? block(0n, n + 1n, one, two) : block(0n, n + 1n, two, one);
}

const T = Number(data[0]);
const out = [];
for (let t = 0; t < T; t++) {
  const row = data.slice(1 + 7 * t, 8 + 7 * t).map(BigInt);
  out.push(String(countBulbs(...row)));
}
console.log(out.join("\n"));
