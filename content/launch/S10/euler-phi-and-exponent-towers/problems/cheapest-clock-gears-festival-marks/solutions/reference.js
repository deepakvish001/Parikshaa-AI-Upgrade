const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a * b % p without losing digits, for a, b < p <= 1e9
function mul(a, b, p) {
  return (((a * (b >>> 16)) % p) * 65536 + a * (b & 65535)) % p;
}

function power(b, e, p) {
  let r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = mul(r, b, p);
    b = mul(b, b, p);
    e = Math.floor(e / 2);
  }
  return r;
}

// Return the smallest total price of gears that reach every target from 1, or -1.
function cheapestGears(p, gears, price, targets) {
  const primes = [];
  let rest = p - 1;
  for (let d = 2; d * d <= rest; d++) {
    if (rest % d === 0) {
      primes.push(d);
      while (rest % d === 0) rest /= d;
    }
  }
  if (rest > 1) primes.push(rest);

  let need = 1;
  for (const t of targets) {
    if (power(t, need, p) === 1) continue;
    let order = p - 1;
    for (const q of primes) while (order % q === 0 && power(t, order / q, p) === 1) order /= q;
    let a = need, b = order;
    while (b !== 0) [a, b] = [b, a % b];
    need = (need / a) * order;
  }

  const checks = [];
  for (const q of primes) {
    if (need % q !== 0) continue;
    let full = 1, step = q;
    while (need % (full * q) === 0) full *= q;
    while ((p - 1) % (step * q) === 0) step *= q;
    checks.push((p - 1) / ((step / full) * q));
  }

  const size = 1 << checks.length;
  const cheapest = new Array(size).fill(Infinity);
  const best = new Array(size).fill(Infinity);
  for (let i = 0; i < gears.length; i++) {
    let mask = 0;
    for (let bit = 0; bit < checks.length; bit++) if (power(gears[i], checks[bit], p) !== 1) mask |= 1 << bit;
    cheapest[mask] = Math.min(cheapest[mask], price[i]);
  }

  best[0] = 0;
  for (let mask = 1; mask < size; mask++) {
    if (cheapest[mask] === Infinity) continue;
    for (let have = 0; have < size; have++) best[have | mask] = Math.min(best[have | mask], best[have] + cheapest[mask]);
  }
  return best[size - 1] < Infinity ? best[size - 1] : -1;
}

const [p, n] = data;
const gears = data.slice(3, 3 + n);
const price = data.slice(3 + n, 3 + 2 * n);
const targets = data.slice(3 + 2 * n);
console.log(String(cheapestGears(p, gears, price, targets)));
