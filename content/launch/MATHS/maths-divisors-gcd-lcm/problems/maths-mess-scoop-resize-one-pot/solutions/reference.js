function common(x, y) {
  while (y) { const t = x % y; x = y; y = t; }
  return x;
}

function bestScoop(a) {
  const n = a.length;
  const suffix = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) suffix[i] = common(suffix[i + 1], a[i]);
  let left = 0, bestG = 0, bestCost = 0;
  for (let i = 0; i < n; i++) {
    const g = common(left, suffix[i + 1]);
    const down = a[i] - (a[i] % g);
    let cost = 1000000000;
    if (down >= 1) cost = a[i] - down;
    if (down + g <= 1000000000) cost = Math.min(cost, down + g - a[i]);
    if (g > bestG || (g === bestG && cost < bestCost)) {
      bestG = g;
      bestCost = cost;
    }
    left = common(left, a[i]);
  }
  return [bestG, bestCost];
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
console.log(bestScoop(data.slice(1)).join(" "));
