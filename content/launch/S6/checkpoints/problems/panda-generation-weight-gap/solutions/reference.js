const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// weight[i] and parent[i] belong to panda i (index 0 unused). Return [generation, gap].
function widestGeneration(n, weight, parent) {
  const gen = new Int32Array(n + 1);
  const low = [weight[1]];
  const high = [weight[1]];
  gen[1] = 1;
  for (let i = 2; i <= n; i++) {
    const g = gen[parent[i]] + 1;
    gen[i] = g;
    if (g > low.length) {
      low.push(weight[i]);
      high.push(weight[i]);
    }
    low[g - 1] = Math.min(low[g - 1], weight[i]);
    high[g - 1] = Math.max(high[g - 1], weight[i]);
  }
  let best = 0;
  for (let g = 1; g < low.length; g++) if (high[g] - low[g] > high[best] - low[best]) best = g;
  return [best + 1, high[best] - low[best]];
}

const n = data[0];
const weight = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(widestGeneration(n, weight, parent).join(" "));
