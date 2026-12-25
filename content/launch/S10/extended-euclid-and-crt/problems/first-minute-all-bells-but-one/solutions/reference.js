const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function hcf(a, b) {
  while (b) [a, b] = [b, a % b];
  return a;
}

function inverse(a, m) {
  let r0 = m, r1 = a % m, t0 = 0n, t1 = 1n;
  while (r1) {
    const q = r0 / r1;
    [r0, r1] = [r1, r0 - q * r1];
    [t0, t1] = [t1, t0 - q * t1];
  }
  return t0 < 0n ? t0 + m : t0;
}

// a rule is [remainder, period]; null means impossible.
function join(a, b) {
  if (!a || !b) return null;
  const g = hcf(a[1], b[1]);
  if ((b[0] - a[0]) % g !== 0n) return null;
  const step = b[1] / g;
  let d = ((b[0] - a[0]) / g) % step;
  if (d < 0n) d += step;
  return [a[0] + a[1] * ((d * inverse(a[1] / g, step)) % step), a[1] * step];
}

// bell i rings at x when x % p[i] === r[i]. p and r hold BigInt. Return the minute, or -1n.
function firstMinute(p, r) {
  const n = p.length;
  const after = new Array(n + 1);
  after[n] = [0n, 1n];
  for (let i = n - 1; i >= 0; i--) after[i] = join(after[i + 1], [r[i], p[i]]);
  let before = [0n, 1n];
  let best = -1n;
  for (let i = 0; i < n; i++) {
    const both = join(before, after[i + 1]);
    if (both && (best < 0n || both[0] < best)) best = both[0];
    before = join(before, [r[i], p[i]]);
  }
  return best;
}

const p = [], r = [];
for (let i = 1; i < data.length; i += 2) {
  p.push(BigInt(data[i]));
  r.push(BigInt(data[i + 1]));
}
console.log(firstMinute(p, r).toString());
