const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 998244353;
const mul = (a, b) => ((a * (b >>> 16)) % MOD * 65536 + a * (b & 65535)) % MOD;

// Return the expected number of draws modulo 998244353.
function expectedDraws(n, c) {
  let tickets = 0;
  for (const size of c) tickets += size;
  const f = new Int32Array(tickets + 1);
  const inv = [0, 1];
  f[0] = 1;
  let top = 0;
  for (const size of c) {
    top += size;
    for (let s = top; s >= size; s--) f[s] = (f[s] - f[s - size] + MOD) % MOD;
  }
  for (let x = 2; x <= tickets + 1; x++) inv.push(MOD - mul(Math.floor(MOD / x), inv[MOD % x]));
  let total = 0;
  for (let s = 1; s <= tickets; s++) total = (total - mul(f[s], inv[s + 1]) + MOD) % MOD;
  return mul(total, tickets + 1);
}

const n = data[0];
console.log(String(expectedDraws(n, data.slice(1, n + 1))));
