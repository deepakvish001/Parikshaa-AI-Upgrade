const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// x[i], y[i] is the point of village i. Return the smallest total cost.
function trackCost(n, x, y) {
  const best = new Array(n).fill(1e9);
  const done = new Array(n).fill(false);
  best[0] = 0;
  let total = 0;
  for (let step = 0; step < n; step++) {
    let near = -1;
    for (let i = 0; i < n; i++) if (!done[i] && (near < 0 || best[i] < best[near])) near = i;
    total += best[near];
    done[near] = true;
    for (let i = 0; i < n; i++) {
      if (!done[i]) best[i] = Math.min(best[i], Math.max(Math.abs(x[i] - x[near]), Math.abs(y[i] - y[near])));
    }
  }
  return total;
}

const n = data[0];
const x = [];
const y = [];
for (let i = 0; i < n; i++) {
  x.push(data[1 + 2 * i]);
  y.push(data[2 + 2 * i]);
}
console.log(String(trackCost(n, x, y)));
