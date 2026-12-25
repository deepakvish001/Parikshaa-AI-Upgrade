const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrays are indexed 1..n; par and eat are used from 2. Return the smallest starting load.
function smallestStart(n, gift, par, eat) {
  const gains = Array.from({ length: n + 1 }, () => []);
  const losses = Array.from({ length: n + 1 }, () => []);
  for (let v = n; v >= 1; v--) {
    const cost = v > 1 ? eat[v] : 0;
    let stock = gift[v] - cost;
    let need = cost;
    gains[v].sort((a, b) => a[0] - b[0]);
    losses[v].sort((a, b) => b[0] + b[1] - (a[0] + a[1]));
    for (const list of [gains[v], losses[v]]) {
      for (const [want, change] of list) {
        need = Math.max(need, want - stock);
        stock += change;
      }
    }
    stock -= cost;
    need = Math.max(need, -stock);
    if (v === 1) return need;
    (stock >= 0 ? gains : losses)[par[v]].push([need, stock]);
  }
  return 0;
}

const n = data[0];
const gift = [0, ...data.slice(1, n + 1)];
const par = [0, 0, ...data.slice(n + 1, 2 * n)];
const eat = [0, 0, ...data.slice(2 * n, 3 * n - 1)];
console.log(smallestStart(n, gift, par, eat));
