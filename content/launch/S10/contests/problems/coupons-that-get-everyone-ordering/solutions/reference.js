const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[i] and c[i] for i = 1..n. edges holds the friend pairs [a, b]. Return the smallest total cost.
function cheapestCoupons(n, t, c, edges) {
  const friends = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of edges) {
    friends[a].push(b);
    friends[b].push(a);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    for (const u of friends[v])
      if (u !== parent[v]) {
        parent[u] = v;
        order.push(u);
      }
  }
  const alone = new Array(n + 1).fill(0);
  const helped = new Array(n + 1).fill(0);
  const after = new Array(n + 1).fill(0);
  const extra = Array.from({ length: n + 1 }, () => []);
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i];
    const more = extra[v].sort((x, y) => x - y);
    const prefix = [0];
    for (const x of more) prefix.push(prefix[prefix.length - 1] + x);
    const answer = [0, 1].map((h) => {
      const need = Math.max(0, t[v] - h);
      const best = c[v] + after[v];
      return need < prefix.length ? Math.min(best, after[v] + prefix[need]) : best;
    });
    alone[v] = answer[0];
    helped[v] = answer[1];
    const p = parent[v];
    if (p) {
      after[p] += helped[v];
      extra[p].push(alone[v] - helped[v]);
    }
  }
  return alone[1];
}

const n = data[0];
const t = [0, ...data.slice(1, 1 + n)];
const c = [0, ...data.slice(1 + n, 1 + 2 * n)];
const edges = [];
for (let i = 1 + 2 * n; i + 1 < data.length; i += 2) edges.push([data[i], data[i + 1]]);
console.log(String(cheapestCoupons(n, t, c, edges)));
