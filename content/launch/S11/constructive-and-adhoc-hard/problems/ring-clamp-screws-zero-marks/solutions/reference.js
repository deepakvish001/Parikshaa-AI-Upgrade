const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the n counts of turns (pair i = screws i and i+1), fewest in total, or an empty array if impossible.
function screwTurns(n, m, a) {
  const mod = (v) => ((v % m) + m) % m;
  const c = new Array(n);
  c[0] = mod(-a[0]);
  for (let i = 1; i < n; i++) c[i] = mod(-a[i] - c[i - 1]);
  const value = (i, t) => mod(i % 2 === 0 ? c[i] - t : c[i] + t);
  let t = 0;
  if (n % 2 === 0) {
    if (c[n - 1] !== 0) return [];
    const up = c.filter((_, i) => i % 2 === 0).sort((x, y) => x - y);
    const down = c.filter((v, i) => i % 2 === 1 && v !== 0).map((v) => m - v).sort((x, y) => x - y);
    let best = 0;
    let p = 0;
    for (let j = 0; j < down.length; j++) {
      while (p < up.length && up[p] < down[j]) p++;
      if (p - j - 1 < best) {
        best = p - j - 1;
        t = down[j];
      }
    }
  } else {
    let bestSum = -1;
    for (const v of [c[n - 1], c[n - 1] + m]) {
      if (v % 2 !== 0) continue;
      let sum = 0;
      for (let i = 0; i < n; i++) sum += value(i, v / 2);
      if (bestSum < 0 || sum < bestSum) {
        bestSum = sum;
        t = v / 2;
      }
    }
    if (bestSum < 0) return [];
  }
  return c.map((_, i) => value(i, t));
}

const out = [];
let at = 1;
for (let q = 0; q < data[0]; q++) {
  const n = data[at];
  const m = data[at + 1];
  const x = screwTurns(n, m, data.slice(at + 2, at + 2 + n));
  at += 2 + n;
  out.push(x.length ? x.join(" ") : "-1");
}
console.log(out.join("\n"));
