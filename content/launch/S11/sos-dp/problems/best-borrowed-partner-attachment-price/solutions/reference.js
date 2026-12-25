const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestPartner(m, a, f, v) {
  const size = 1 << m;
  const top = new Int32Array(size), who = new Int32Array(size), other = new Int32Array(size);
  for (let i = 0; i < a.length; i++) {
    const x = a[i], g = f[i], w = v[i];
    if (w > top[x]) {
      if (who[x] !== g) other[x] = top[x];
      top[x] = w;
      who[x] = g;
    } else if (g !== who[x] && w > other[x]) other[x] = w;
  }
  for (let bit = 0; bit < m; bit++) {
    for (let t = 0; t < size; t++) {
      if (!((t >> bit) & 1)) continue;
      const s = t ^ (1 << bit);
      const w = top[s], g = who[s];
      if (!w) continue;
      if (w > top[t]) {
        const rest = who[t] !== g ? top[t] : other[t];
        other[t] = Math.max(rest, other[s]);
        top[t] = w;
        who[t] = g;
      } else {
        const rest = g !== who[t] ? w : other[s];
        if (rest > other[t]) other[t] = rest;
      }
    }
  }
  return a.map((x, i) => {
    const t = (size - 1) ^ x;
    const price = who[t] !== f[i] ? top[t] : other[t];
    return price ? price : -1;
  });
}

const n = data[0], m = data[1];
const a = data.slice(2, 2 + n), f = data.slice(2 + n, 2 + 2 * n), v = data.slice(2 + 2 * n);
console.log(bestPartner(m, a, f, v).join(" "));
