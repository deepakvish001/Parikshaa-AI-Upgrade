const P = 1000000007;

function power(b, e, mod) {
  let r = 1n, base = BigInt(b % mod);
  const big = BigInt(mod);
  while (e > 0) {
    if (e % 2 === 1) r = (r * base) % big;
    base = (base * base) % big;
    e = Math.floor(e / 2);
  }
  return Number(r % big);
}

function common(a, b) {
  while (b > 0) [a, b] = [b, a % b];
  return a;
}

// the prime powers of x as pairs [prime, exponent]
function factorize(x) {
  const out = [];
  for (let p = 2; p * p <= x; p++) {
    if (x % p !== 0) continue;
    let e = 0;
    while (x % p === 0) {
      x /= p;
      e++;
    }
    out.push([p, e]);
  }
  if (x > 1) out.push([x, 1]);
  return out;
}

// the smallest t >= 1 with g^t = 1 modulo q, a power of the prime p
function orderOf(g, p, q) {
  let t = (q / p) * (p - 1);
  for (const [r] of [[p, 1], ...factorize(p - 1)]) {
    while (t % r === 0 && power(g, t / r, q) === 1) t /= r;
  }
  return t;
}

// Return the largest number of patterns with no two alike, modulo P.
function countPatterns(m, g, k) {
  let groups = [[1, 1]]; // for each divisor d of m: [order of g modulo d, phi(d)]
  for (const [p, e] of factorize(m)) {
    const old = groups.slice();
    let q = 1;
    for (let i = 1; i <= e; i++) {
      q *= p;
      const t = orderOf(g, p, q), h = (q / p) * (p - 1);
      for (const [r, f] of old) groups.push([(r / common(r, t)) * t, f * h]);
    }
  }
  const cycles = new Map(); // length: number of cycles of that length
  let R = 1;
  for (const [r, f] of groups) {
    cycles.set(r, (cycles.get(r) || 0) + f / r);
    if (r > R) R = r;
  }
  const turns = [[1, 1]]; // [f, phi(f)] for the divisors f of R
  for (const [p, e] of factorize(R)) {
    const old = turns.slice();
    let q = 1;
    for (let i = 1; i <= e; i++) {
      q *= p;
      for (const [f, h] of old) turns.push([f * q, h * (q / p) * (p - 1)]);
    }
  }
  let total = 0n;
  for (const [f, ways] of turns) {
    let parts = 0;
    for (const [r, many] of cycles) parts += many * common(r, R / f);
    total += BigInt(ways) * BigInt(power(k, parts, P));
  }
  return Number(((total % BigInt(P)) * BigInt(power(R, P - 2, P))) % BigInt(P));
}

const [m, g, k] = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
console.log(String(countPatterns(m, g, k)));
