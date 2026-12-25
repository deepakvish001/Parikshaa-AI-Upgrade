const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rating[i] is the arrester on pole i. Each strike is [u, w]. Return one number per strike.
function surgeLeft(n, parent, rating, strikes) {
  let levels = 1;
  while (1 << levels <= n) levels++;
  const up = [new Int32Array(n + 1)];
  const low = [new Int32Array(n + 1)];
  for (let i = 1; i <= n; i++) {
    up[0][i] = i === 1 ? 0 : parent[i];
    low[0][i] = rating[i];
  }
  for (let k = 1; k < levels; k++) {
    up.push(new Int32Array(n + 1));
    low.push(new Int32Array(n + 1));
    for (let i = 1; i <= n; i++) {
      up[k][i] = up[k - 1][up[k - 1][i]];
      low[k][i] = Math.min(low[k - 1][i], low[k - 1][up[k - 1][i]]);
    }
  }
  return strikes.map(([u, w]) => {
    let x = u;
    while (w > 0) {
      for (let k = levels - 1; k >= 0; k--) if (low[k][x] > w) x = up[k][x];
      if (x === 0) break;
      w %= rating[x];
      x = up[0][x];
    }
    return w;
  });
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
let at = n > 1 ? n + 1 : 2;
const rating = [0, ...data.slice(at, at + n)];
at += n;
const strikes = [];
for (let t = 0; t < q; t++, at += 2) strikes.push([data[at], data[at + 1]]);
console.log(surgeLeft(n, parent, rating, strikes).join("\n"));
