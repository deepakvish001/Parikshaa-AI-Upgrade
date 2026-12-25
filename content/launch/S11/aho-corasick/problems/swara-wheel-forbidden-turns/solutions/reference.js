const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;
// a * b % MOD without losing digits
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;

function times(x, y) {
  return x.map((row) =>
    y[0].map((_, j) => {
      let acc = 0;
      for (let t = 0; t < row.length; t++) acc = (acc + mulmod(row[t], y[t][j])) % MOD;
      return acc;
    })
  );
}

function countWheels(n, phrases) {
  const swaras = "SRGMPDN";
  const go = [new Array(7).fill(0)];
  const bad = [false];
  for (const phrase of phrases) {
    let u = 0;
    for (const ch of phrase) {
      const c = swaras.indexOf(ch);
      if (go[u][c] === 0) {
        go[u][c] = go.length;
        go.push(new Array(7).fill(0));
        bad.push(false);
      }
      u = go[u][c];
    }
    bad[u] = true;
  }
  const fail = new Int32Array(go.length);
  const order = [0];
  for (let at = 0; at < order.length; at++) {
    const u = order[at];
    if (u !== 0) bad[u] = bad[u] || bad[fail[u]];
    for (let c = 0; c < 7; c++) {
      const v = go[u][c];
      if (v !== 0) {
        fail[v] = u !== 0 ? go[fail[u]][c] : 0;
        order.push(v);
      } else if (u !== 0) {
        go[u][c] = go[fail[u]][c];
      }
    }
  }
  const safe = [...go.keys()].filter((u) => !bad[u]);
  const step = safe.map((u) => safe.map((v) => go[u].filter((w) => w === v).length));
  const primes = [];
  const divisors = [];
  let rest = n;
  for (let p = 2; p * p <= rest; p++) {
    if (rest % p === 0) {
      primes.push(p);
      while (rest % p === 0) rest /= p;
    }
  }
  if (rest > 1) primes.push(rest);
  for (let d = 1; d * d <= n; d++) {
    if (n % d === 0) {
      divisors.push(d);
      if (d !== n / d) divisors.push(n / d);
    }
  }
  divisors.sort((a, b) => a - b);
  const powers = new Map([[1, step]]);
  let total = 0;
  for (const d of divisors) {
    if (d > 1) {
      const q = primes.find((p) => d % p === 0);
      const base = powers.get(d / q);
      let result = base;
      for (let bit = 30 - Math.clz32(q); bit >= 0; bit--) {
        result = times(result, result);
        if ((q >> bit) & 1) result = times(result, base);
      }
      powers.set(d, result);
    }
    let phi = n / d;
    for (const p of primes) if ((n / d) % p === 0) phi = (phi / p) * (p - 1);
    let closed = 0;
    for (let i = 0; i < safe.length; i++) closed = (closed + powers.get(d)[i][i]) % MOD;
    total = (total + mulmod(phi, closed)) % MOD;
  }
  let inverse = 1;
  let b = n;
  for (let e = MOD - 2; e > 0; e >>= 1, b = mulmod(b, b)) if (e & 1) inverse = mulmod(inverse, b);
  return mulmod(total, inverse);
}

console.log(countWheels(Number(data[0]), data.slice(2)));
