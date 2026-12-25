const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestOrder(n, s, k, c, m, f) {
  const tries = [0, Math.min(1, m), Math.min(m, Math.floor(n / k)), Math.min(m, Math.ceil(n / k))];
  let best = n * s;
  for (const x of tries) {
    let cost = x * c + Math.max(0, n - x * k) * s;
    if (x > 0) cost += f;
    best = Math.min(best, cost);
  }
  return best;
}

console.log(String(cheapestOrder(...data)));
