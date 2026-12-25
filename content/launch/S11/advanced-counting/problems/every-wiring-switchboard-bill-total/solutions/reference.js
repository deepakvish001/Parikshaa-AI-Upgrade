const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// price[d] is the cost for a station with d cables, d = 1..n-1. Return the sum of all bills.
function totalBill(n, price) {
  const mod = 1000000007;
  const mul = (a, b) => (((a * (b >>> 16)) % mod) * 65536 + a * (b & 65535)) % mod;
  const inv = new Array(n + 1).fill(1);
  for (let i = 2; i <= n; i++) inv[i] = mul(mod - Math.floor(mod / i), inv[mod % i]);
  let total = 0, ways = 1, power = 1;
  for (let d = n - 1; d >= 1; d--) {
    total = (total + mul(mul(price[d] % mod, ways), power)) % mod;
    power = mul(power, n - 1);
    ways = mul(mul(ways, d - 1), inv[n - d]);
  }
  return mul(total, n);
}

const n = data[0];
const price = [0, ...data.slice(1)];
console.log(String(totalBill(n, price)));
