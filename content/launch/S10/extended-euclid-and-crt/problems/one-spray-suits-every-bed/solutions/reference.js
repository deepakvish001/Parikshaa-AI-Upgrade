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

// bed i allows day d when d % m[i] is u[i] or v[i]. All values are BigInt. Return the day, or -1n.
function sprayDay(D, m, u, v) {
  let best = -1n;
  const walk = (i, x, period) => {
    if (i === m.length) {
      let shift = (x - D) % period;
      if (shift < 0n) shift += period;
      if (best < 0n || D + shift < best) best = D + shift;
      return;
    }
    const g = hcf(period, m[i]);
    const step = m[i] / g;
    const inv = inverse(period / g, step);
    for (const want of [u[i], v[i]]) {
      if ((want - x) % g !== 0n) continue;
      let d = ((want - x) / g) % step;
      if (d < 0n) d += step;
      walk(i + 1, x + period * ((d * inv) % step), period * step);
    }
  };
  walk(0, 0n, 1n);
  return best;
}

let at = 1;
const out = [];
for (let c = 0; c < Number(data[0]); c++) {
  const k = Number(data[at++]);
  const D = BigInt(data[at++]);
  const m = [], u = [], v = [];
  for (let i = 0; i < k; i++) {
    m.push(BigInt(data[at++]));
    u.push(BigInt(data[at++]));
    v.push(BigInt(data[at++]));
  }
  out.push(sprayDay(D, m, u, v).toString());
}
console.log(out.join("\n"));
