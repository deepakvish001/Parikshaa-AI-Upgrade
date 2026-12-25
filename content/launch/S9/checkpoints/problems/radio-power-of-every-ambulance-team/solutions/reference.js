const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x[0..n-1] are the positions. Return the total power modulo 1000000007 (a Number or BigInt).
function totalPower(n, x) {
  const mod = 1000000007;
  const mul = (a, b) => ((a * (b >>> 16)) % mod * 65536 + a * (b & 65535)) % mod;
  const sorted = Float64Array.from(x).sort();
  let w0 = 0, w1 = 0, w2 = 0, t0 = 0, t1 = 0, t2 = 0, total = 0;
  for (let i = 0; i < n; i++) {
    const v = sorted[i] % mod;
    const square = mul(v, v);
    const here = (mul(square, t0) - mul((2 * v) % mod, t1) + t2 + mod) % mod;
    total = (total + here) % mod;
    t0 = (2 * t0 + w0 + 2) % mod;
    t1 = (2 * t1 + w1 + 2 * v) % mod;
    t2 = (2 * t2 + w2 + 2 * square) % mod;
    w0 = (2 * w0 + 1) % mod;
    w1 = (2 * w1 + v) % mod;
    w2 = (2 * w2 + square) % mod;
  }
  return total;
}

console.log(String(totalPower(data[0], data.slice(1, 1 + data[0]))));
