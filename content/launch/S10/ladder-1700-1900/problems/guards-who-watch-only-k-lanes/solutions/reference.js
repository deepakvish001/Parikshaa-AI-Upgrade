const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i - 2] is the parent of junction i
function minGuardCost(n, K, cost, parent) {
  const base = new Array(n + 1).fill(0);
  const savings = Array.from({ length: n + 1 }, () => []);
  for (let v = n; v >= 1; v--) {
    const s = savings[v].sort((a, b) => b - a);
    const withGuard = base[v] + cost[v - 1];
    let held = withGuard;
    let open = withGuard;
    for (let k = 0; k < s.length && k < K; k++) {
      open -= s[k];
      if (k + 1 < K) held -= s[k];
    }
    const best = Math.min(base[v], open);
    if (v === 1) return best;
    const p = parent[v - 2];
    base[p] += held;
    if (held > best) savings[p].push(held - best);
  }
  return 0;
}

const [n, K] = data;
console.log(String(minGuardCost(n, K, data.slice(2, 2 + n), data.slice(2 + n))));
