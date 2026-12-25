const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function morningStock(F, d, c) {
  let need = F;
  for (let i = d.length - 1; i >= 0; i--) {
    const m = need + c[i];
    need = m > 0 ? m + Math.floor((m - 1) / (d[i] - 1)) : 0;
    if (need > 1e15) return -1;
  }
  return need;
}

const [n, F] = data;
const d = [];
const c = [];
for (let i = 0; i < n; i++) {
  d.push(data[2 + 2 * i]);
  c.push(data[3 + 2 * i]);
}
console.log(String(morningStock(F, d, c)));
