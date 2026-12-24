const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestPay(t, d, p) {
  const order = t.map((_, i) => i).sort((a, b) => d[a] - d[b]);
  const top = Math.max(...d);
  const own = new Array(top + 1).fill(0);
  const lent = new Array(top + 1).fill(0);
  for (const i of order) {
    const need = t[i];
    const due = d[i];
    const pay = p[i];
    for (let x = due; x >= need; x--) lent[x] = Math.max(lent[x], lent[x - need] + pay);
    if (need <= due) for (let x = 0; x <= top; x++) lent[x] = Math.max(lent[x], own[x] + pay);
    for (let x = due; x >= need; x--) own[x] = Math.max(own[x], own[x - need] + pay);
  }
  return Math.max(...own, ...lent);
}

const t = [];
const d = [];
const p = [];
for (let i = 0; i < data[0]; i++) {
  t.push(data[1 + 3 * i]);
  d.push(data[2 + 3 * i]);
  p.push(data[3 + 3 * i]);
}
console.log(bestPay(t, d, p));
