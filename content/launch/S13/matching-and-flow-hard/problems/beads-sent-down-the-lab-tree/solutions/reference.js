const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The arrays use the indexes 1..n; boss[i] < i. Return the largest number of used beads.
function mostBeads(n, boss, make, need, lane) {
  const rest = Array.from({ length: n + 1 }, () => new Float64Array(1));
  for (let v = n; v >= 1; v--) {
    const g = rest[v];
    const s = g.length;
    const f = new Float64Array(s + 1).fill(Infinity);
    for (let k = 0; k < s; k++) f[k] = g[k] + need[v] + lane[v] * k;
    for (let k = 0; k < s; k++) f[k + 1] = Math.min(f[k + 1], g[k] + make[v]);
    rest[v] = f;
    if (v > 1) {
      const up = rest[boss[v]];
      const out = new Float64Array(up.length + f.length - 1).fill(Infinity);
      for (let i = 0; i < up.length; i++) {
        for (let j = 0; j < f.length; j++) {
          const x = up[i] + f[j];
          if (x < out[i + j]) out[i + j] = x;
        }
      }
      rest[boss[v]] = out;
      rest[v] = null;
    }
  }
  return rest[1].reduce((x, y) => Math.min(x, y));
}

const n = data[0];
const boss = [0, 0, ...data.slice(1, n)];
const make = [0, ...data.slice(n, 2 * n)];
const need = [0, ...data.slice(2 * n, 3 * n)];
const lane = [0, ...data.slice(3 * n, 4 * n)];
console.log(String(mostBeads(n, boss, make, need, lane)));
