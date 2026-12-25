const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007;

// a * b mod MOD without losing digits, for 0 <= a, b < MOD
function times(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

function countStrings(w, h, k) {
  const g = k + 1;
  let total = 0;
  if (g <= w) total = (total + (h + 1) * (w + 1 - g)) % MOD;
  if (g <= h) total = (total + (w + 1) * (h + 1 - g)) % MOD;
  const limit = Math.floor(Math.min(w, h) / g);
  const mu = new Int32Array(limit + 1).fill(1);
  const composite = new Uint8Array(limit + 1);
  for (let p = 2; p <= limit; p++) {
    if (composite[p]) continue;
    for (let v = p; v <= limit; v += p) {
      if (v > p) composite[v] = 1;
      mu[v] = -mu[v];
    }
    for (let v = p * p; v <= limit; v += p * p) mu[v] = 0;
  }
  for (let d = 1; d <= limit; d++) {
    const step = g * d;
    const cw = Math.floor(w / step), ch = Math.floor(h / step);
    const across = (cw * (w + 1) - (step * cw * (cw + 1)) / 2) % MOD;
    const up = (ch * (h + 1) - (step * ch * (ch + 1)) / 2) % MOD;
    total = (total + 2 * mu[d] * times(across, up) + 2 * MOD) % MOD;
  }
  return total;
}

console.log(String(countStrings(data[0], data[1], data[2])));
