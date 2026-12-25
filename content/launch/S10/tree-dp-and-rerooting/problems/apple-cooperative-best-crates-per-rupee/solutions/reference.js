const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Arrays are indexed 1..n; par and road are used from 2. Return [p, q].
function bestCooperative(n, fee, crates, staff, par, road) {
  let p = 0, q = 1;
  const value = new Array(n + 1), got = new Array(n + 1), cost = new Array(n + 1);
  while (true) {
    for (let i = 1; i <= n; i++) {
      value[i] = q * crates[i] - p * staff[i];
      got[i] = crates[i];
      cost[i] = staff[i];
    }
    let best = -Infinity, at = 0;
    for (let v = n; v >= 1; v--) {
      if (value[v] > best) {
        best = value[v];
        at = v;
      }
      if (v > 1) {
        const gain = value[v] - p * road[v];
        if (gain > 0) {
          const u = par[v];
          value[u] += gain;
          got[u] += got[v];
          cost[u] += cost[v] + road[v];
        }
      }
    }
    if (best - p * fee <= 0) return [p, q];
    const a = got[at], b = cost[at] + fee;
    let x = a, y = b;
    while (y) [x, y] = [y, x % y];
    p = a / x;
    q = b / x;
  }
}

const n = data[0], fee = data[1];
const crates = [0, ...data.slice(2, 2 + n)];
const staff = [0, ...data.slice(2 + n, 2 + 2 * n)];
const par = [0, 0, ...data.slice(2 + 2 * n, 1 + 3 * n)];
const road = [0, 0, ...data.slice(1 + 3 * n, 4 * n)];
console.log(bestCooperative(n, fee, crates, staff, par, road).join(" "));
