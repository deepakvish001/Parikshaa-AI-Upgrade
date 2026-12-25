const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function exchangeCosts(n, k, roads) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of roads) {
    near[u].push([v, w]);
    near[v].push([u, w]);
  }
  const parent = new Int32Array(n + 1), length = new Int32Array(n + 1), size = new Int32Array(n + 1).fill(1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    for (const [u, w] of near[v]) {
      if (u !== parent[v]) {
        parent[u] = v;
        length[u] = w;
        order.push(u);
      }
    }
  }
  for (let i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
  const downPrice = new Array(n + 1).fill(0), upPrice = new Array(n + 1).fill(0), total = new Array(n + 1).fill(0);
  const first = new Array(n + 1).fill(0), second = new Array(n + 1).fill(0), above = new Array(n + 1).fill(0);
  for (let i = 1; i < n; i++) {
    const v = order[i];
    downPrice[v] = length[v] * Math.floor((size[v] + k - 1) / k);
    upPrice[v] = length[v] * Math.floor((n - size[v] + k - 1) / k);
    total[1] += downPrice[v];
  }
  for (let i = n - 1; i > 0; i--) {
    const v = order[i], p = parent[v];
    const value = downPrice[v] + first[v];
    if (value > first[p]) {
      second[p] = first[p];
      first[p] = value;
    } else if (value > second[p]) {
      second[p] = value;
    }
  }
  for (let i = 1; i < n; i++) {
    const v = order[i], p = parent[v];
    const other = downPrice[v] + first[v] === first[p] ? second[p] : first[p];
    above[v] = upPrice[v] + Math.max(above[p], other);
    total[v] = total[p] - downPrice[v] + upPrice[v];
  }
  const answer = [];
  for (let v = 1; v <= n; v++) answer.push(total[v] - Math.max(first[v], above[v]));
  return answer;
}

const roads = [];
for (let i = 0; i + 1 < data[0]; i++) roads.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(exchangeCosts(data[0], data[1], roads).join(" "));
