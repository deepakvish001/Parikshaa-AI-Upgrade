const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mulMod(x, y, mod) {
  return (((x * Math.floor(y / 1024)) % mod) * 1024 + x * (y % 1024)) % mod;
}

function agreeingDays(a, m, c, last) {
  const seen = new Int32Array(m);
  const powers = [0];
  const base = a % m;
  let v = base;
  while (seen[v] === 0) {
    seen[v] = powers.length;
    powers.push(v);
    v = mulMod(v, base, m);
  }
  const start = seen[v];
  const period = powers.length - start;
  let count = 0;
  for (let n = 1; n < start && n <= last; n++) if (powers[n] === (n + c) % m) count++;
  let g = period;
  let other = m;
  while (other !== 0) [g, other] = [other, g % other];
  const step = m / g;
  let x0 = 1;
  let x1 = 0;
  let r0 = (period / g) % step;
  let r1 = step;
  while (r1 !== 0) {
    const t = Math.floor(r0 / r1);
    [r0, r1] = [r1, r0 - t * r1];
    [x0, x1] = [x1, x0 - t * x1];
  }
  const inverse = ((x0 % step) + step) % step;
  for (let first = start; first < powers.length; first++) {
    const need = (((powers[first] - c - first) % m) + m) % m;
    if (first > last || need % g !== 0) continue;
    const k = mulMod(need / g, inverse, step);
    const top = Math.floor((last - first) / period);
    if (k <= top) count += Math.floor((top - k) / step) + 1;
  }
  return count;
}

console.log(agreeingDays(data[0], data[1], data[2], data[3]));
