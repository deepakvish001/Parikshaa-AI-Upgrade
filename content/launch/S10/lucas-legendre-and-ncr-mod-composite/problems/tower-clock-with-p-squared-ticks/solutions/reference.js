const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a * b % m without going past 2^53, for m below 2^30
function times(a, b, m) {
  return (((a * Math.floor(b / 32768)) % m) * 32768 + a * (b % 32768)) % m;
}

function power(x, e, m) {
  let r = 1;
  for (x %= m; e > 0; e = Math.floor(e / 2), x = times(x, x, m)) if (e % 2 === 1) r = times(r, x, m);
  return r;
}

// p is a number; queries is an array of [n, k] as BigInt. Return [hour, minute] for each.
function clockReadings(p, queries) {
  const mod = p * p;
  const base = BigInt(p);
  const fact = new Array(p).fill(1);
  const harmonic = new Array(p).fill(0);
  const inverse = new Array(p).fill(1);
  for (let i = 1; i < p; i++) {
    if (i > 1) inverse[i] = ((p - Math.floor(p / i)) * inverse[p % i]) % p;
    fact[i] = times(fact[i - 1], i, mod);
    harmonic[i] = (harmonic[i - 1] + inverse[i]) % p;
  }
  const strip = (start) => {
    let m = start;
    let u = 1;
    let total = 0n;
    while (m > 0n) {
      const q = m / base;
      const r = Number(m % base);
      u = times(times(u, fact[r], mod), (1 + ((Number(q % base) * harmonic[r]) % p) * p) % mod, mod);
      total += q;
      m = q;
    }
    return [u, total];
  };
  return queries.map(([n, k]) => {
    const [u1, v1] = strip(n);
    const [u2, v2] = strip(k);
    const [u3, v3] = strip(n - k);
    const v = v1 - v2 - v3;
    let value = 0;
    if (v < 2n) {
      let u = times(u1, power(times(u2, u3, mod), p * (p - 1) - 1, mod), mod);
      if (v === 1n) u = times(times(u, fact[p - 1], mod), p, mod);
      value = u;
    }
    return [Math.floor(value / p), value % p];
  });
}

const p = Number(data[0]);
const queries = [];
for (let i = 0; i < Number(data[1]); i++) queries.push([BigInt(data[2 + 2 * i]), BigInt(data[3 + 2 * i])]);
console.log(clockReadings(p, queries).map((pair) => pair.join(" ")).join("\n"));
