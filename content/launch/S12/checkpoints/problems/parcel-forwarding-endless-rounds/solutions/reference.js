const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function factorise(x) {
  const out = [];
  for (let p = 2; p * p <= x; p += p === 2 ? 1 : 2) {
    let e = 0;
    while (x % p === 0) {
      x /= p;
      e++;
    }
    if (e) out.push([p, e]);
  }
  if (x > 1) out.push([x, 1]);
  return out;
}

function powMod(b, e, m) {
  const mod = BigInt(m);
  let r = 1n % mod;
  let base = BigInt(b) % mod;
  let left = BigInt(e);
  while (left > 0n) {
    if (left & 1n) r = (r * base) % mod;
    base = (base * base) % mod;
    left >>= 1n;
  }
  return Number(r);
}

function common(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

// Return [number of rounds, largest number of forwards before a round].
function parcelRounds(n, k) {
  let wait = 0;
  let groups = [[1, 1]];
  for (const [p, e] of factorise(n)) {
    if (k % p === 0) {
      let inside = 0;
      let rest = k;
      while (rest % p === 0) {
        rest /= p;
        inside++;
      }
      wait = Math.max(wait, Math.ceil(e / inside));
      continue;
    }
    let order = p - 1;
    for (const [q] of factorise(p - 1)) while (order % q === 0 && powMod(k, order / q, p) === 1) order /= q;
    const steps = [[1, 1]];
    let power = 1;
    let size = p - 1;
    for (let j = 1; j <= e; j++) {
      power *= p;
      if (powMod(k, order, power) !== 1 % power) order *= p;
      steps.push([size, order]);
      size *= p;
    }
    const next = [];
    for (const [f, o] of groups) for (const [s, r] of steps) next.push([f * s, (o / common(o, r)) * r]);
    groups = next;
  }
  let loops = 0;
  for (const [f, o] of groups) loops += f / o;
  return [loops, wait];
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(parcelRounds(data[1 + 2 * i], data[2 + 2 * i]).join(" "));
console.log(out.join("\n"));
