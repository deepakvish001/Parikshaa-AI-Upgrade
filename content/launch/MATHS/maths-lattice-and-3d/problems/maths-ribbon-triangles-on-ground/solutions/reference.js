const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of peg triangles modulo 10^9 + 7, as a Number.
function countRibbons(n, m) {
  const MOD = 1000000007;
  const mul = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
  const choose3 = (k) => {
    const x = BigInt(k);
    return Number(((x * (x - 1n) * (x - 2n)) / 6n) % BigInt(MOD));
  };
  const low = Math.min(n, m);
  const phi = new Int32Array(low + 1);
  for (let i = 0; i <= low; i++) phi[i] = i;
  for (let p = 2; p <= low; p++) {
    if (phi[p] === p) {
      for (let j = p; j <= low; j += p) phi[j] -= phi[j] / p;
    }
  }
  const total = choose3((n + 1) * (m + 1));
  const straight = (mul(m + 1, choose3(n + 1)) + mul(n + 1, choose3(m + 1))) % MOD;
  let slanted = 0;
  for (let d = 2; d <= low; d++) {
    const s = Math.floor(n / d);
    const t = Math.floor(m / d);
    const a = s * (n + 1) - (d * s * (s + 1)) / 2;
    const b = t * (m + 1) - (d * t * (t + 1)) / 2;
    slanted = (slanted + mul(mul(phi[d], a % MOD), b % MOD)) % MOD;
  }
  return (((total - straight - 2 * slanted) % MOD) + 2 * MOD) % MOD;
}

console.log(String(countRibbons(data[0], data[1])));
