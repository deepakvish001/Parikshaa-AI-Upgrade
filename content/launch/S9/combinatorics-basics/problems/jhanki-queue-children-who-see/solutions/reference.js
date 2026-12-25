const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalViewers(h, k) {
  const MOD = 1000000007;
  const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
  const n = h.length;
  let orders = 1;
  for (let i = 2; i <= n; i++) orders = mul(orders, i);
  const inv = [0, 1];
  for (let i = 2; i <= n; i++) inv.push(mul(MOD - Math.floor(MOD / i), inv[MOD % i]));
  const tall = Int32Array.from(h).sort().reverse();
  let total = 0, g = 0;
  for (let i = 0; i < n; i++) {
    while (g < n && tall[g] >= tall[i]) g++;
    total = (total + mul(Math.min(k, g), inv[g])) % MOD;
  }
  return mul(total, orders);
}

console.log(totalViewers(data.slice(2), data[1]));
