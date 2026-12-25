const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Count the boarding orders with passenger x at place k, modulo 1000000007.
function boardingOrders(n, x, k) {
  const M = 1000000007;
  const mul = (a, b) => ((a * (b >>> 16)) % M * 65536 + a * (b & 65535)) % M;
  const top = 2 * n;
  const fact = new Array(top + 1).fill(1), inv = new Array(top + 1).fill(1);
  for (let i = 1; i <= top; i++) fact[i] = mul(fact[i - 1], i);
  let base = fact[top], power = M - 2, result = 1;
  while (power > 0) {
    if (power % 2 === 1) result = mul(result, base);
    base = mul(base, base);
    power = Math.floor(power / 2);
  }
  inv[top] = result;
  for (let i = top; i > 0; i--) inv[i - 1] = mul(inv[i], i);
  const choose = (a, b) => (b < 0 || b > a ? 0 : mul(mul(fact[a], inv[b]), inv[a - b]));
  const sub = (a, b) => (a - b + M) % M;
  let total = 0;
  for (let d = Math.max(0, k - 1 - (n - x)); d < Math.min(x, k); d++) {
    const before = sub(choose(x - 1 + d, d), choose(x - 1 + d, d - 1));
    const m = k - 1 - d;
    const inside = sub(choose(2 * m, m), choose(2 * m, m - 1));
    const u = n - x - m;
    const h = x - 1 - d;
    const after = sub(choose(2 * u + h, u), choose(2 * u + h, u - 1));
    total = (total + mul(mul(before, inside), after)) % M;
  }
  return total;
}

console.log(String(boardingOrders(data[0], data[1], data[2])));
