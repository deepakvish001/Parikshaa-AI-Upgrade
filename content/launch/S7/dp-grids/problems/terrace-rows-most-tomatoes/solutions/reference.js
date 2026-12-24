const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostKilos(kg) {
  let best = kg[0].slice();
  const m = best.length;
  for (let i = 1; i < kg.length; i++) {
    const nxt = new Array(m);
    for (let j = 0; j < m; j++) {
      let above = best[j];
      if (j > 0) above = Math.max(above, best[j - 1]);
      if (j + 1 < m) above = Math.max(above, best[j + 1]);
      nxt[j] = kg[i][j] + above;
    }
    best = nxt;
  }
  return Math.max(...best);
}

const [n, m] = data;
const kg = [];
for (let i = 0; i < n; i++) kg.push(data.slice(2 + i * m, 2 + (i + 1) * m));
console.log(mostKilos(kg));
