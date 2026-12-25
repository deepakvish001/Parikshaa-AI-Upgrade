const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mulMod(x, y, mod) {
  let r = 0;
  for (let shift = 68719476736; shift >= 1; shift /= 4096) {
    const chunk = Math.floor(y / shift) % 4096;
    r = (((r * 4096) % mod) + x * chunk) % mod;
  }
  return r;
}
function powMod(b, e, mod) {
  let r = 1 % mod;
  b %= mod;
  while (e > 0) {
    if (e % 2 === 1) r = mulMod(r, b, mod);
    b = mulMod(b, b, mod);
    e = Math.floor(e / 2);
  }
  return r;
}
function primePowers(n) {
  const found = [];
  for (let p = 2; p * p <= n; p += p === 2 ? 1 : 2) {
    if (n % p !== 0) continue;
    let e = 0;
    while (n % p === 0) {
      n /= p;
      e++;
    }
    found.push([p, e]);
  }
  if (n > 1) found.push([n, 1]);
  return found;
}

function firstMeet(m, a, b) {
  let x = 1 % m;
  let y = 1 % m;
  for (let t = 1; t <= 45; t++) {
    x = mulMod(x, a % m, m);
    y = mulMod(y, b % m, m);
    if (x === y) return t;
  }
  let rest = 1;
  let phi = 1;
  for (const [p, e] of primePowers(m)) {
    const inA = a % p === 0;
    const inB = b % p === 0;
    if (inA !== inB) return -1;
    if (!inA) {
      const power = p ** e;
      rest *= power;
      phi *= (power / p) * (p - 1);
    }
  }
  let x0 = 1;
  let x1 = 0;
  let r0 = b % rest;
  let r1 = rest;
  while (r1 !== 0) {
    const t = Math.floor(r0 / r1);
    [r0, r1] = [r1, r0 - t * r1];
    [x0, x1] = [x1, x0 - t * x1];
  }
  const inverse = ((x0 % rest) + rest) % rest;
  const ratio = mulMod(a % rest, inverse, rest);
  let order = phi;
  for (const [r] of primePowers(phi)) while (order % r === 0 && powMod(ratio, order / r, rest) === 1 % rest) order /= r;
  return order * (Math.floor(45 / order) + 1);
}

for (let i = 0; i < data[0]; i++) console.log(firstMeet(data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]));
