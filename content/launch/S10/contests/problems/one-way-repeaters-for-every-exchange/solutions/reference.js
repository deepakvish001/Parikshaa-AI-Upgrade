const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return n answers, for the exchange at tower 1, 2, ..., n.
function repeaterCounts(n, R, links) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of links) {
    adj[u].push(v);
    adj[v].push(u);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const u = order[i];
    for (const v of adj[u]) {
      if (v !== parent[u]) {
        parent[v] = u;
        order.push(v);
      }
    }
  }
  const placed = new Array(n + 1).fill(0);
  const first = new Int32Array(n + 1);
  const second = new Int32Array(n + 1);
  const receive = (node, count, depth) => {
    if (depth === R) {
      placed[node] += count + 1;
      return;
    }
    placed[node] += count;
    if (depth + 1 > first[node]) {
      second[node] = first[node];
      first[node] = depth + 1;
    } else if (depth + 1 > second[node]) {
      second[node] = depth + 1;
    }
  };
  for (let i = n - 1; i > 0; i--) receive(parent[order[i]], placed[order[i]], first[order[i]]);
  for (const u of order) {
    for (const child of adj[u]) {
      if (child === parent[u]) continue;
      const own = first[child];
      const gave = placed[child] + (own === R ? 1 : 0);
      const share = own === R ? 0 : own + 1;
      const rest = share === first[u] ? second[u] : first[u];
      receive(child, placed[u] - gave, rest);
    }
  }
  return placed.slice(1);
}

const n = data[0];
const R = data[1];
const links = [];
for (let i = 0; i < n - 1; i++) links.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(repeaterCounts(n, R, links).join(" "));
