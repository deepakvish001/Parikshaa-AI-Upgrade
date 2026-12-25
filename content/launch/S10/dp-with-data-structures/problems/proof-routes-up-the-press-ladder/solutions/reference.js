const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the senior of worker i (p[1] = 0). offers holds [u, v, w]. Return the best total.
function bestRoutes(n, p, offers) {
  const size = new Array(n + 1).fill(1), enter = new Array(n + 1).fill(1), nxt = new Array(n + 1).fill(2);
  for (let i = n; i > 1; i--) size[p[i]] += size[i];
  for (let i = 2; i <= n; i++) {
    enter[i] = nxt[p[i]];
    nxt[p[i]] += size[i];
    nxt[i] = enter[i] + 1;
  }
  const tree = new Array(n + 2).fill(0), below = new Array(n + 1).fill(0);
  const add = (i, amount) => {
    for (; i <= n; i += i & -i) tree[i] += amount;
  };
  const ending = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of offers) ending[v].push([u, w]);
  let total = 0;
  for (let v = n; v > 0; v--) {
    let best = below[v];
    for (const [u, w] of ending[v]) {
      let path = 0;
      for (let i = enter[u]; i > 0; i &= i - 1) path += tree[i];
      best = Math.max(best, w + below[v] + path);
    }
    if (v > 1) {
      below[p[v]] += best;
      add(enter[v], below[v] - best);
      add(enter[v] + size[v], best - below[v]);
    }
    total = best;
  }
  return total;
}

const n = data[0], m = data[1];
const p = [0, 0, ...data.slice(2, n + 1)];
const offers = [];
for (let k = 0; k < m; k++) offers.push(data.slice(n + 1 + 3 * k, n + 4 + 3 * k));
console.log(String(bestRoutes(n, p, offers)));
