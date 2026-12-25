const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cost[i] is the gas at degree i (cost[0] is not used). Return a list of pairs [X, Y].
function bestPlans(price, cost, starts) {
  const n = price.length - 1;
  const h = new Array(n + 1).fill(0);
  for (let i = 1; i < n; i++) h[i + 1] = 2 * h[i] - h[i - 1] + 2 * cost[i];
  const y = price.map((a, i) => a - h[i]);
  const hull = [];
  for (let i = 0; i <= n; i++) {
    if (price[i] < 0) continue;
    while (hull.length > 1) {
      const a = hull[hull.length - 2];
      const b = hull[hull.length - 1];
      // the products pass 2^53
      if (BigInt(y[b] - y[a]) * BigInt(i - b) > BigInt(y[i] - y[b]) * BigInt(b - a)) break;
      hull.pop();
    }
    hull.push(i);
  }
  return starts.map((s) => {
    let lo = 0;
    let hi = hull.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (hull[mid] < s) lo = mid + 1;
      else hi = mid;
    }
    const b = hull[lo];
    if (b === s) return [price[s], 1];
    const a = hull[lo - 1];
    const below = BigInt(b - a);
    const top = BigInt(y[a] + h[s]) * below + BigInt(y[b] - y[a]) * BigInt(s - a);
    let g = below;
    let rest = top < 0n ? -top : top;
    while (rest > 0n) [g, rest] = [rest, g % rest];
    return [top / g, below / g];
  });
}

const [n, q] = data;
const price = data.slice(2, n + 3);
const cost = [0, ...data.slice(n + 3, 2 * n + 2)];
const starts = data.slice(2 * n + 2, 2 * n + 2 + q);
console.log(bestPlans(price, cost, starts).map((f) => f.join(" ")).join("\n"));
