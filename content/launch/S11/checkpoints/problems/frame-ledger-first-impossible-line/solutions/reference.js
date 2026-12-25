const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstBadLine(n, m, lines) {
  const far = 4e15;
  const par = Array.from({ length: n + 1 }, (_, i) => i);
  const sign = new Array(n + 1).fill(1);
  const size = new Array(n + 1).fill(1);
  const off = new Array(n + 1).fill(0);
  const low = new Array(n + 1).fill(0);
  const high = new Array(n + 1).fill(far);
  const find = (x) => {
    const path = [];
    while (par[x] !== x) {
      path.push(x);
      x = par[x];
    }
    for (let k = path.length - 1; k >= 0; k--) {
      const y = path[k];
      const p = par[y];
      if (p !== x) {
        off[y] += sign[y] * off[p];
        sign[y] *= sign[p];
        par[y] = x;
      }
    }
    return x;
  };
  for (let i = 0; i < m; i++) {
    const [u, v, t] = lines[i];
    const ru = find(u);
    const rv = find(v);
    const a = sign[u];
    const c = sign[v];
    const rest = t - off[u] - off[v];
    if (ru === rv) {
      if (a + c === 0) {
        if (rest !== 0) return i + 1;
      } else {
        if (rest % 2 !== 0) return i + 1;
        const z = rest / (a + c);
        if (z < low[ru] || z > high[ru]) return i + 1;
        low[ru] = high[ru] = z;
      }
      continue;
    }
    const s = -a * c;
    const d = c * rest;
    let lo = s === 1 ? low[rv] - d : d - high[rv];
    let hi = s === 1 ? high[rv] - d : d - low[rv];
    lo = Math.max(lo, low[ru]);
    hi = Math.min(hi, high[ru]);
    if (lo > hi) return i + 1;
    if (size[ru] >= size[rv]) {
      par[rv] = ru;
      sign[rv] = s;
      off[rv] = d;
      low[ru] = lo;
      high[ru] = hi;
      size[ru] += size[rv];
    } else {
      par[ru] = rv;
      sign[ru] = s;
      off[ru] = -s * d;
      low[rv] = s === 1 ? lo + d : d - hi;
      high[rv] = s === 1 ? hi + d : d - lo;
      size[rv] += size[ru];
    }
  }
  return 0;
}

const [n, m] = data;
const lines = [];
for (let i = 0; i < m; i++) lines.push([data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]]);
console.log(String(firstBadLine(n, m, lines)));
