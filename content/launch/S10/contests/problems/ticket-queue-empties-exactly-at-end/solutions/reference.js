const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function powerIn(x, p) {
  let total = 0;
  while (x) {
    x = Math.floor(x / p);
    total += x;
  }
  return total;
}

// a and b are below mod <= 1e9; splitting b keeps every step below 2^53.
function mulMod(a, b, mod) {
  return (((a * Math.floor(b / 65536)) % mod) * 65536 + a * (b % 65536)) % mod;
}

function binomialMod(top, r, mod, primes) {
  if (r < 0 || r > top) return 0;
  let value = 1 % mod;
  for (const p of primes) {
    if (p > top) break;
    const e = powerIn(top, p) - powerIn(r, p) - powerIn(top - r, p);
    for (let j = 0; j < e; j++) value = mulMod(value, p, mod);
  }
  return value;
}

// cases holds [n, s, k]. Return the answers modulo mod.
function countLogs(cases, mod) {
  let limit = 1;
  for (const c of cases) limit = Math.max(limit, c[0]);
  const composite = new Uint8Array(limit + 1);
  const primes = [];
  for (let p = 2; p <= limit; p++) {
    if (composite[p]) continue;
    primes.push(p);
    for (let x = p * p; x <= limit; x += p) composite[x] = 1;
  }
  return cases.map(([n, s, k]) => {
    if (n < s || (n - s) % (k + 1)) return 0;
    const a = (n - s) / (k + 1);
    const stay = binomialMod(n - 1, a, mod, primes);
    const early = binomialMod(n - 1, a - 1, mod, primes);
    return (((stay - ((k * early) % mod)) % mod) + mod) % mod;
  });
}

const [q, mod] = data;
const cases = [];
for (let c = 0; c < q; c++) cases.push(data.slice(2 + 3 * c, 5 + 3 * c));
console.log(countLogs(cases, mod).join("\n"));
