const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countRows(n, r, y, p, q) {
  const M = 1000000007;
  const times = (a, b) => ((a * (b >>> 16)) % M * 65536 + a * (b & 65535)) % M;
  const size = n + r + y + 1;
  const fact = new Int32Array(size);
  const inv = new Int32Array(size);
  fact[0] = 1;
  for (let i = 1; i < size; i++) fact[i] = times(fact[i - 1], i);
  let b = fact[size - 1];
  let last = 1;
  for (let e = M - 2; e > 0; e >>= 1, b = times(b, b)) if (e & 1) last = times(last, b);
  inv[size - 1] = last;
  for (let i = size - 1; i > 0; i--) inv[i - 1] = times(inv[i], i);
  const pick = (a, c) => times(times(fact[a], inv[c]), inv[a - c]);
  const cuts = (items, blocks) => {
    if (items === 0 || blocks === 0) return items === blocks ? 1 : 0;
    if (blocks > items) return 0;
    return pick(items - 1, blocks - 1);
  };
  let total = 0;
  for (let x = 0; x <= r; x++) {
    for (let z = Math.max(0, x - 1); z <= Math.min(y, x + 1); z++) {
      const free = n - r - y - (r - x) * p - (y - z) * q;
      if (free >= 0) {
        const orders = x === z && x > 0 ? 2 : 1;
        const words = times(times(orders, cuts(r, x)), cuts(y, z));
        total = (total + times(words, pick(free + r + y, r + y))) % M;
      }
    }
  }
  return total;
}

console.log(countRows(data[0], data[1], data[2], data[3], data[4]));
