const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Peg i is at (x[i], y[i]). Return the length of the longest nest.
function longestNest(L, x, y) {
  const keys = x.map((u, i) => {
    const v = BigInt(y[i]);
    return [(BigInt(u) << 62n) / v - (u < 0 ? 1n : 0n), (BigInt(L - u) << 62n) / v - (L - u < 0 ? 1n : 0n)];
  });
  keys.sort((p, q) => (p[0] !== q[0] ? (p[0] < q[0] ? -1 : 1) : p[1] > q[1] ? -1 : p[1] < q[1] ? 1 : 0));
  const tails = [];
  for (const [, value] of keys) {
    let low = 0;
    let high = tails.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (tails[mid] < value) low = mid + 1;
      else high = mid;
    }
    tails[low] = value;
  }
  return tails.length;
}

const n = data[0];
const x = [];
const y = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 2 * i]);
  y.push(data[3 + 2 * i]);
}
console.log(longestNest(data[1], x, y));
