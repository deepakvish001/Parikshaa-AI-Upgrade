const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mulmod(x, y, m) {
  return (((x * Math.floor(y / 65536)) % m) * 65536 + x * (y % 65536)) % m;
}

function power(x, e, p) {
  let r = 1 % p;
  for (x %= p; e > 0; e = Math.floor(e / 2)) {
    if (e % 2) r = mulmod(r, x, p);
    x = mulmod(x, x, p);
  }
  return r;
}

function gcdOf(x, y) {
  return y === 0 ? x : gcdOf(y, x % y);
}

function inverse(x, mod) {
  let r0 = mod, r1 = x % mod, t0 = 0, t1 = 1;
  while (r1) {
    const q = Math.floor(r0 / r1);
    [r0, r1] = [r1, r0 - q * r1];
    [t0, t1] = [t1, t0 - q * t1];
  }
  return ((t0 % mod) + mod) % mod;
}

// a[i] and b[i] describe nurse i. Return the number of visited beds.
function bedsVisited(p, a, b) {
  const n = p - 1;
  let rest = n;
  const primes = [];
  for (let f = 2; f * f <= rest; f++) {
    if (rest % f) continue;
    primes.push(f);
    while (rest % f === 0) rest /= f;
  }
  if (rest > 1) primes.push(rest);
  let g = 1;
  while (primes.some((q) => power(g, n / q, p) === 1)) g++;
  const classes = [];
  for (let i = 0; i < a.length; i++) {
    let order = n;
    for (const q of primes) while (order % q === 0 && power(a[i], order / q, p) === 1) order /= q;
    const d = n / order;
    const h = power(g, order, p);
    let target = power(b[i], order, p);
    let s = 1;
    while (s * s <= d) s++;
    const table = new Map();
    let value = 1 % p;
    for (let j = 0; j < s; j++) {
      if (!table.has(value)) table.set(value, j);
      value = mulmod(value, h, p);
    }
    const back = power(value, p - 2, p);
    let r = 0;
    while (!table.has(target)) {
      target = mulmod(target, back, p);
      r += s;
    }
    classes.push([d, (r + table.get(target)) % d]);
  }
  function unionSize(first, mod, y, sign) {
    let total = 0;
    for (let j = first; j < classes.length; j++) {
      const [d, r] = classes[j];
      let lcm = mod, z = y;
      if (mod % d === 0) {
        if (y % d !== r) continue;
      } else {
        const common = gcdOf(mod, d);
        if ((r - y) % common) continue;
        const part = d / common;
        const diff = ((((r - y) / common) % part) + part) % part;
        const t = mulmod(diff, inverse(mod / common, part), part);
        lcm = mod * part;
        z = y + mod * t;
      }
      total += sign * (n / lcm);
      total += unionSize(j + 1, lcm, z, -sign);
    }
    return total;
  }
  return unionSize(0, 1, 0, 1);
}

const a = [], b = [];
for (let i = 0; i < data[1]; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(bedsVisited(data[0], a, b));
