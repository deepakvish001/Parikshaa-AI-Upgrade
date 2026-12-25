const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const M = 998244353;
const times = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;

// Sum of K*K over all 2^n sets, modulo 998244353.
function snapshotCost(n, L, p) {
  p = Float64Array.from(p).sort();
  const power = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) power[i] = (power[i - 1] * 2) % M;
  const after = new Int32Array(n);
  for (let i = 0, end = 0; i < n; i++) {
    while (end < n && p[end] <= p[i] + L) end++;
    after[i] = end;
  }
  const ways = new Array(n), order = new Array(n);
  let openWays = 0, openOrder = 0, total = 0;
  for (let i = 0, j = 0; i < n; i++) {
    while (p[j] + L < p[i]) {
      const space = power[after[j] - j - 1];
      openWays = (openWays + times(ways[j], space)) % M;
      openOrder = (openOrder + times((order[j] + ways[j]) % M, space)) % M;
      j++;
    }
    ways[i] = (1 + openWays) % M;
    order[i] = (1 + openOrder) % M;
    total = (total + times((2 * order[i] - ways[i] + M) % M, power[n - 1 - i])) % M;
  }
  return total;
}

console.log(String(snapshotCost(data[0], data[1], data.slice(2, 2 + data[0]))));
