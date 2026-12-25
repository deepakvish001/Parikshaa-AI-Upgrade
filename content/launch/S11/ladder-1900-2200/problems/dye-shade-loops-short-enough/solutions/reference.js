const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(BigInt);

function powmod(base, e, mod) {
  let result = 1n % mod;
  base %= mod;
  while (e > 0n) {
    if (e & 1n) result = (result * base) % mod;
    base = (base * base) % mod;
    e >>= 1n;
  }
  return result;
}
function primePowers(v) {
  const found = [];
  let rest = Number(v);
  for (let d = 2; d * d <= rest; d++) {
    if (rest % d !== 0) continue;
    let e = 0;
    while (rest % d === 0) {
      rest /= d;
      e++;
    }
    found.push([BigInt(d), e]);
  }
  if (rest > 1) found.push([BigInt(rest), 1]);
  return found;
}
function common(a, b) {
  while (b !== 0n) [a, b] = [b, a % b];
  return a;
}

// Stirring turns x into a*x mod m, gcd(a, m) = 1 (BigInt values). Return the number of loops of length at most t.
function shortLoops(m, a, t) {
  let groups = [[1n, 1n, 1n]];
  for (const [p, e] of primePowers(m)) {
    let order = p - 1n;
    for (const [q] of primePowers(p - 1n)) while (order % q === 0n && powmod(a, order / q, p) === 1n) order /= q;
    const more = groups.slice();
    let power = 1n;
    for (let j = 0; j < e; j++) {
      power *= p;
      while (powmod(a, order, power) !== 1n % power) order *= p;
      const phi = (power / p) * (p - 1n);
      for (const [d, f, k] of groups) more.push([d * power, f * phi, (k / common(k, order)) * order]);
    }
    groups = more;
  }
  let total = 0n;
  for (const [, f, k] of groups) if (k <= t) total += f / k;
  return total;
}

console.log(String(shortLoops(data[0], data[1], data[2])));
