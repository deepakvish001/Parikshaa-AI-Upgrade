const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map((x) => BigInt(x));

function primesOf(x) {
  const found = [];
  let rest = Number(x);
  for (let p = 2; p * p <= rest; p += p === 2 ? 1 : 2) {
    let k = 0;
    while (rest % p === 0) {
      rest /= p;
      k++;
    }
    if (k) found.push([BigInt(p), k]);
  }
  if (rest > 1) found.push([BigInt(rest), 1]);
  return found;
}

function power(base, e, m) {
  let result = 1n % m;
  base %= m;
  for (; e > 0n; e >>= 1n) {
    if (e & 1n) result = (result * base) % m;
    base = (base * base) % m;
  }
  return result;
}

function common(x, y) {
  while (y) [x, y] = [y, x % y];
  return x;
}
// n, a and D are BigInt. Return the number of lamps modulo 1000000007 (a BigInt).
function luckyTotal(n, a, D) {
  const mod = 1000000007n;
  let parts = [[1n, 1n]];
  for (const [p, k] of primesOf(n)) {
    let order = p - 1n;
    for (const [q] of primesOf(p - 1n)) {
      while (order % q === 0n && power(a, order / q, p) === 1n) order /= q;
    }
    let block = 1n;
    const more = [];
    for (let j = 0; j < k; j++) {
      block *= p;
      while (power(a, order, block) !== 1n % block) order *= p;
      const phi = block - block / p;
      for (const [o, f] of parts) more.push([(o / common(o, order)) * order, f * phi]);
    }
    parts = parts.concat(more);
  }
  let total = 0n;
  for (const [order, phi] of parts) total = (total + phi * (D / order)) % mod;
  return total;
}

console.log(String(luckyTotal(data[0], data[1], data[2])));
