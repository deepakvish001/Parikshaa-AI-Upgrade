const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the sum over all k^n tickets of (number of places of p) squared, modulo 1000000007.
function totalPrize(n, k, p) {
  const mod = 1000000007;
  const mul = (a, b) => ((a * (b >>> 16)) % mod * 65536 + a * (b & 65535)) % mod;
  const power = (base, e) => {
    let result = 1;
    while (e > 0) {
      if (e % 2 === 1) result = mul(result, base);
      base = mul(base, base);
      e = Math.floor(e / 2);
    }
    return result;
  };
  const m = p.length;
  if (m > n) return 0;
  const pi = new Int32Array(m);
  for (let i = 1; i < m; i++) {
    let j = pi[i - 1];
    while (j && p[i] !== p[j]) j = pi[j - 1];
    pi[i] = j + (p[i] === p[j] ? 1 : 0);
  }
  const starts = n - m + 1;
  const single = mul(starts % mod, power(k, n - m));
  let pairs = 0;
  for (let border = pi[m - 1]; border; border = pi[border - 1]) {
    const d = m - border;
    if (d < starts) pairs = (pairs + mul((starts - d) % mod, power(k, n - m - d))) % mod;
  }
  const far = starts - m;
  if (far > 0) {
    let x = far;
    let y = far + 1;
    if (x % 2 === 0) x /= 2;
    else y /= 2;
    pairs = (pairs + mul(mul(x % mod, y % mod), power(k, n - 2 * m))) % mod;
  }
  return (single + 2 * pairs) % mod;
}

console.log(totalPrize(Number(data[0]), Number(data[1]), data[2]));
