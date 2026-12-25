const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function mulMod(x, y, p) {
  return (((x * (y >>> 16)) % p) * 65536 + x * (y & 65535)) % p;
}

function powerMod(x, e, p) {
  let r = 1;
  while (e > 0) {
    if (e % 2 === 1) r = mulMod(r, x, p);
    x = mulMod(x, x, p);
    e = Math.floor(e / 2);
  }
  return r;
}

// return (as a BigInt) the number of seconds t < T at which the dish is on a watched direction
function countAlerts(p, a, b, x0, T, watched) {
  const marks = new Set(watched);
  const hasStart = marks.has(x0) ? 1n : 0n;
  if (a === 0) return hasStart + (T - 1n) * (marks.has(b) ? 1n : 0n);
  if (a === 1) {
    if (b === 0) return T * hasStart;
    const inverse = powerMod(b, p - 2, p);
    let total = 0n;
    for (const y of watched) {
      const first = BigInt(mulMod((y - x0 + p) % p, inverse, p));
      if (first < T) total += (T - 1n - first) / BigInt(p) + 1n;
    }
    return total;
  }
  const fixed = mulMod(b, powerMod((1 - a + p) % p, p - 2, p), p);
  const start = (x0 - fixed + p) % p;
  if (start === 0) return T * hasStart;
  let period = p - 1;
  let rest = p - 1;
  for (let q = 2; rest > 1; q++) {
    if (q * q > rest) q = rest;
    if (rest % q === 0) {
      while (rest % q === 0) rest /= q;
      while (period % q === 0 && powerMod(a, period / q, p) === 1) period /= q;
    }
  }
  const block = Math.min(period, Math.floor(Math.sqrt(period * watched.length)) + 1);
  const table = new Map();
  let power = 1;
  for (let j = 0; j < block; j++) {
    table.set(power, j);
    power = mulMod(power, a, p);
  }
  const jump = powerMod(power, p - 2, p);
  const scale = powerMod(start, p - 2, p);
  const jumps = Math.ceil(period / block);
  let total = 0n;
  for (const y of watched) {
    let value = mulMod((y - fixed + p) % p, scale, p);
    for (let i = 0; i < jumps; i++) {
      const j = table.get(value);
      if (j !== undefined) {
        const first = BigInt(i * block + j);
        if (first < T) total += (T - 1n - first) / BigInt(period) + 1n;
        break;
      }
      value = mulMod(value, jump, p);
    }
  }
  return total;
}

const [p, a, b, x0] = data.slice(0, 4).map(Number);
const k = Number(data[5]);
const watched = data.slice(6, 6 + k).map(Number);
console.log(String(countAlerts(p, a, b, x0, BigInt(data[4]), watched)));
