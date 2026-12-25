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

// bell i rings at x when x % p[i] === r[i]. L, R, p, r are BigInt, t is a number. Return a BigInt.
function exactMinutes(t, L, R, p, r) {
  const k = p.length;
  const sums = new Array(k + 1).fill(0n);
  const walk = (start, size, x, period) => {
    if (period > R) {
      if (x >= L && x <= R) sums[size] += 1n;
    } else {
      const upto = x <= R ? (R - x) / period + 1n : 0n;
      const below = x < L ? (L - 1n - x) / period + 1n : 0n;
      sums[size] += upto - below;
    }
    for (let i = start; i < k; i++) {
      if (period > R) {
        if (x % p[i] === r[i]) walk(i + 1, size + 1, x, period);
        continue;
      }
      const g = hcf(period, p[i]);
      if ((r[i] - x) % g !== 0n) continue;
      const step = p[i] / g;
      let d = ((r[i] - x) / g) % step;
      if (d < 0n) d += step;
      const next = x + period * ((d * inverse(period / g, step)) % step);
      if (next <= R) walk(i + 1, size + 1, next, period * step);
    }
  };
  walk(0, 0, 0n, 1n);
  let total = 0n, ways = 1n;
  for (let j = t; j <= k; j++) {
    total += ((j - t) % 2 ? -ways : ways) * sums[j];
    ways = (ways * BigInt(j + 1)) / BigInt(j + 1 - t);
  }
  return total;
}

let at = 1;
const out = [];
for (let c = 0; c < Number(data[0]); c++) {
  const k = Number(data[at++]);
  const t = Number(data[at++]);
  const L = BigInt(data[at++]);
  const R = BigInt(data[at++]);
  const p = [], r = [];
  for (let i = 0; i < k; i++) {
    p.push(BigInt(data[at++]));
    r.push(BigInt(data[at++]));
  }
  out.push(exactMinutes(t, L, R, p, r).toString());
}
console.log(out.join("\n"));
