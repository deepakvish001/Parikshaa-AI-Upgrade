const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;
function times(x, y) {
  return ((x * (y >>> 16)) % MOD * 65536 + x * (y & 65535)) % MOD;
}

function safeOrders(cap, s, a, b) {
  if (s + a - b < 0 || s + a - b > cap) return 0;
  const n = a + b;
  const fact = new Int32Array(n + 1);
  const inverse = new Int32Array(n + 1);
  fact[0] = 1;
  for (let i = 1; i <= n; i++) fact[i] = times(fact[i - 1], i);
  let base = fact[n], power = MOD - 2, result = 1;
  while (power > 0) {
    if (power % 2 === 1) result = times(result, base);
    base = times(base, base);
    power = Math.floor(power / 2);
  }
  inverse[n] = result;
  for (let i = n; i > 0; i--) inverse[i - 1] = times(inverse[i], i);
  const period = cap + 2;
  let total = 0;
  for (let x = a % period; x <= n; x += period) {
    total = (total + times(times(fact[n], inverse[x]), inverse[n - x])) % MOD;
  }
  const first = ((b - s - 1) % period + period) % period;
  for (let x = first; x <= n; x += period) {
    total = (total + MOD - times(times(fact[n], inverse[x]), inverse[n - x])) % MOD;
  }
  return total;
}

console.log(safeOrders(data[0], data[1], data[2], data[3]));
