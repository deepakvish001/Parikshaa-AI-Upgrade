const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const mod = (x, m) => ((x % m) + m) % m;

function inverse(x, m) {
  let old = x % m, cur = m, u = 1, v = 0;
  while (cur) {
    const q = Math.floor(old / cur);
    [old, cur] = [cur, old - q * cur];
    [u, v] = [v, u - q * v];
  }
  return mod(u, m);
}

function stonesNeeded(a, b, p, s, loads) {
  let g = a, h = b;
  while (h) [g, h] = [h, g % h];
  const step = b / g, inv = inverse(a / g, step);
  return loads.map((w) => {
    let best = -1;
    if (w % g === 0) {
      const x0 = mod(mod(w / g, step) * inv, step);
      const left = Math.max(-p, -Math.floor((b * s - w) / a));
      const right = Math.min(p, Math.floor((w + b * s) / a));
      const first = left + mod(x0 - left, step);
      const last = right - mod(right - x0, step);
      if (first <= last) {
        const bend = Math.floor(w / a);
        const near0 = -mod(-x0, step), near1 = bend - mod(bend - x0, step);
        for (const spot of [first, last, near0, near0 + step, near1, near1 + step]) {
          const x = Math.min(Math.max(spot, first), last);
          const stones = Math.abs(x) + Math.abs((w - a * x) / b);
          if (best < 0 || stones < best) best = stones;
        }
      }
    }
    return best;
  });
}

console.log(stonesNeeded(d[1], d[2], d[3], d[4], d.slice(5)).join(" "));
