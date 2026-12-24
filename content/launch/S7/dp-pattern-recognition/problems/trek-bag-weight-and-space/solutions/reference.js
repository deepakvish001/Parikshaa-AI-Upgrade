const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestComfort(gear, W, V) {
  const best = Array.from({ length: W + 1 }, () => new Array(V + 1).fill(0));
  for (const [kg, litres, comfort] of gear) {
    for (let w = W; w >= kg; w--)
      for (let v = V; v >= litres; v--)
        best[w][v] = Math.max(best[w][v], best[w - kg][v - litres] + comfort);
  }
  return best[W][V];
}

const [n, W, V] = data;
const gear = [];
for (let i = 0; i < n; i++) gear.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(bestComfort(gear, W, V));
