const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function biggestSum(n, k) {
  const M = 1000000007;
  const times = (x, y) => ((x * (y >>> 16)) % M * 65536 + x * (y & 65535)) % M;
  const size = n + k + 1;
  const fact = new Int32Array(size);
  const inv = new Int32Array(size);
  fact[0] = 1;
  for (let i = 1; i < size; i++) fact[i] = times(fact[i - 1], i);
  let b = fact[size - 1];
  let r = 1;
  for (let e = M - 2; e > 0; e >>= 1, b = times(b, b)) if (e & 1) r = times(r, b);
  inv[size - 1] = r;
  for (let i = size - 1; i > 0; i--) inv[i - 1] = times(inv[i], i);
  let total = 0;
  for (let v = 1; v <= n; v++) {
    const last = Math.min(k, Math.floor(n / v));
    for (let j = 1; j <= last; j++) {
      const left = n - j * v;
      const pick = times(times(fact[k], inv[j]), inv[k - j]);
      const ways = times(times(fact[left + k - 1], inv[left]), inv[k - 1]);
      const term = times(pick, ways);
      total = (total + (j % 2 ? term : M - term)) % M;
    }
  }
  return total;
}

console.log(biggestSum(data[0], data[1]));
