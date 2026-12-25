const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the crate number (from 1) on top of crate i (index from 0), or 0.
// Return the smallest possible largest delay.
function worstDelay(p, t, d) {
  const n = t.length;
  const due = d.slice();
  for (let i = n - 1; i >= 0; i--) if (p[i]) due[p[i] - 1] = Math.min(due[p[i] - 1], due[i] - t[i]);
  const order = due.map((_, i) => i).sort((x, y) => due[x] - due[y] || x - y);
  let time = 0, worst = 0;
  for (const i of order) {
    time += t[i];
    worst = Math.max(worst, time - d[i]);
  }
  return worst;
}

const p = [], t = [], d = [];
for (let i = 0; i < data[0]; i++) {
  p.push(data[1 + 3 * i]);
  t.push(data[2 + 3 * i]);
  d.push(data[3 + 3 * i]);
}
console.log(String(worstDelay(p, t, d)));
