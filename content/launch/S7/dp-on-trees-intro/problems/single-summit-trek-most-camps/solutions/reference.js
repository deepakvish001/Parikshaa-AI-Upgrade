const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] for i = 2..n, height[i] for i = 1..n.
function summitTrek(n, parent, height) {
  const fall = new Int32Array(n + 1);
  const hill = new Int32Array(n + 1);
  let best = 1;
  for (let v = n; v >= 2; v--) {
    const p = parent[v];
    const down = height[v] < height[p] ? fall[v] + 1 : 0;
    const arm = height[v] > height[p] ? hill[v] + 1 : down;
    best = Math.max(best, 1 + down + hill[p], 1 + arm + fall[p]);
    fall[p] = Math.max(fall[p], down);
    hill[p] = Math.max(hill[p], arm);
  }
  for (let v = 1; v <= n; v++) best = Math.max(best, 1 + hill[v]);
  return best;
}

const n = data[0];
const height = [0, ...data.slice(1, 1 + n)];
const parent = [0, 0, ...data.slice(1 + n)];
console.log(summitTrek(n, parent, height));
