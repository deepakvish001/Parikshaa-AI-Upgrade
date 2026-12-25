const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function mulmod(x, y, m) {
  return (((x * Math.floor(y / 65536)) % m) * 65536 + x * (y % 65536)) % m;
}

function firstLog(a, b, m) {
  let s = 1;
  while (s * s <= m) s++;
  const table = new Map();
  let value = b % m;
  for (let j = 0; j < s; j++) {
    table.set(value, j);
    value = mulmod(value, a, m);
  }
  let step = 1;
  for (let j = 0; j < s; j++) step = mulmod(step, a, m);
  let cur = 1 % m;
  for (let i = 1; i <= s; i++) {
    cur = mulmod(cur, step, m);
    const j = table.get(cur);
    if (j !== undefined) return i * s - j;
  }
  return -1;
}

function gcdOf(x, y) {
  return y === 0 ? x : gcdOf(y, x % y);
}

// a, b, m are numbers; L and R are BigInt. Return a BigInt.
function countNights(a, b, m, L, R) {
  let total = 0n, x = 1 % m;
  for (let n = 0n; n <= (R < 31n ? R : 31n); n++) {
    if (n >= L && x === b) total++;
    x = mulmod(x, a, m);
  }
  const lo = L > 32n ? L : 32n;
  if (lo > R) return total;
  let m2 = m, g = gcdOf(m2, a);
  while (g > 1) {
    m2 /= g;
    g = gcdOf(m2, a);
  }
  if (b % (m / m2) !== 0) return total;
  let start = 0, period = 1;
  if (m2 > 1) {
    period = firstLog(a % m2, 1, m2);
    const target = b % m2;
    start = target === 1 ? 0 : firstLog(a % m2, target, m2);
  }
  if (start < 0) return total;
  const T = BigInt(period);
  const first = lo + (((BigInt(start) - lo) % T) + T) % T;
  if (first <= R) total += (R - first) / T + 1n;
  return total;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  const v = data.slice(1 + 5 * i, 6 + 5 * i);
  out.push(String(countNights(Number(v[0]), Number(v[1]), Number(v[2]), BigInt(v[3]), BigInt(v[4]))));
}
console.log(out.join("\n"));
