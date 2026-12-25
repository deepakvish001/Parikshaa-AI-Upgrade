const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const M = 1000000007;

// a * b modulo M without losing digits
function mul(a, b) {
  return (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
}

// traps holds [x, y]. Return the paths with at most one trap, modulo 1000000007.
function safePaths(w, h, traps) {
  const size = w + h + 1;
  const fact = new Array(size).fill(1);
  const inv = new Array(size).fill(1);
  for (let i = 1; i < size; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[size - 1], e = M - 2, r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = mul(r, base);
    base = mul(base, base);
    e = Math.floor(e / 2);
  }
  inv[size - 1] = r;
  for (let i = size - 1; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const ways = (dx, dy) => mul(mul(fact[dx + dy], inv[dx]), inv[dy]);
  const points = [...traps, [w, h]].sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const first = [], second = [];
  for (let i = 0; i < points.length; i++) {
    const [x, y] = points[i];
    let once = 0, twice = 0;
    for (let j = 0; j < i; j++) {
      if (points[j][1] > y) continue;
      const way = ways(x - points[j][0], y - points[j][1]);
      once = (once + mul(first[j], way)) % M;
      twice = (twice + mul(second[j], way)) % M;
    }
    first.push((ways(x, y) - once + M) % M);
    second.push((once - twice + M) % M);
  }
  return (first[points.length - 1] + second[points.length - 1]) % M;
}

const [w, h, k] = data;
const traps = [];
for (let i = 0; i < k; i++) traps.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(safePaths(w, h, traps));
