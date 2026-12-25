const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// edges holds [a, b] ropes. Return the answers for knots 1..n.
function extraRope(n, edges) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of edges) {
    near[a].push(b);
    near[b].push(a);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    for (const w of near[v])
      if (w !== parent[v]) {
        parent[w] = v;
        order.push(w);
      }
  }
  const value = new Int32Array(n + 1);
  const want = new Int32Array(n + 1);
  for (let i = n - 1; i > 0; i--) value[parent[order[i]]] ^= value[order[i]] + 1;
  for (let i = 1; i < n; i++) {
    const v = order[i];
    const p = parent[v];
    want[v] = want[p] < 0 ? -1 : (want[p] ^ value[p] ^ (value[v] + 1)) - 1;
  }
  const answer = [];
  for (let v = 1; v <= n; v++) {
    const length = want[v] >= 0 ? value[v] ^ want[v] : 0;
    answer.push(length > 0 ? length : -1);
  }
  return answer;
}

const n = data[0];
const edges = [];
for (let i = 0; i + 1 < n; i++) edges.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(extraRope(n, edges).join(" "));
