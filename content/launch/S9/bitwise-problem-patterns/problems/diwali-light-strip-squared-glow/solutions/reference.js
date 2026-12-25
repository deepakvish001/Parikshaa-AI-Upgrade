const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the colour code of bulb i + 1. Return the total glow modulo 1000000007 (a BigInt is fine).
function glowBill(n, a) {
  const MOD = 1000000007n;
  const prefix = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
  let total = 0n;
  for (let i = 0; i < 30; i++) {
    for (let j = i; j < 30; j++) {
      const c = [0, 0, 0, 0];
      for (let k = 0; k <= n; k++) c[((prefix[k] >> i) & 1) | (((prefix[k] >> j) & 1) << 1)]++;
      const pairs = BigInt(c[0] * c[3] + c[1] * c[2]);
      const shift = BigInt(i === j ? i + j : i + j + 1);
      total = (total + (pairs << shift)) % MOD;
    }
  }
  return total;
}

console.log(String(glowBill(data[0], data.slice(1))));
