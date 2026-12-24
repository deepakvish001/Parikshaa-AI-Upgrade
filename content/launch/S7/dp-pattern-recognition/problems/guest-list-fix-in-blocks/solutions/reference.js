const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function editCost(s, t, r, o, e) {
  const n = s.length;
  const m = t.length;
  const INF = 1000000000;
  const best = new Array(m + 1).fill(0);
  const cut = new Array(m + 1).fill(INF);
  for (let j = 1; j <= m; j++) best[j] = o + e * j;
  for (let i = 1; i <= n; i++) {
    let diag = best[0];
    let grow = INF;
    best[0] = o + e * i;
    for (let j = 1; j <= m; j++) {
      const up = best[j];
      cut[j] = Math.min(cut[j] + e, up + o + e);
      grow = Math.min(grow + e, best[j - 1] + o + e);
      best[j] = Math.min(diag + (s[i - 1] === t[j - 1] ? 0 : r), cut[j], grow);
      diag = up;
    }
  }
  return best[m];
}

console.log(editCost(data[0], data[1], Number(data[2]), Number(data[3]), Number(data[4])));
