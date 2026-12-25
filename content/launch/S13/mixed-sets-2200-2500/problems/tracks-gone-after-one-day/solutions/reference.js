const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// track i joins x[i] and y[i]
function flexiblePairs(n, m, x, y) {
  const ints = () => new Int32Array(n + 1);
  const roads = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < m; i++) {
    roads[x[i]].push(i);
    roads[y[i]].push(i);
  }
  const seen = ints(), low = ints(), depth = ints(), parent = ints(), came = ints().fill(-1), top = ints(), at = ints();
  const turns = ints(), odd = ints(), order = [];
  for (let root = 1; root <= n; root++) {
    if (seen[root]) continue;
    seen[root] = low[root] = order.push(root);
    top[root] = root;
    const stack = [root];
    while (stack.length > 0) {
      const v = stack[stack.length - 1];
      if (at[v] === roads[v].length) {
        stack.pop();
        low[parent[v]] = Math.min(low[parent[v]], low[v]);
        continue;
      }
      const i = roads[v][at[v]++];
      if (i === came[v]) continue;
      const w = x[i] === v ? y[i] : x[i];
      if (seen[w] === 0) {
        seen[w] = low[w] = order.push(w);
        parent[w] = v;
        came[w] = i;
        top[w] = root;
        depth[w] = depth[v] + 1;
        stack.push(w);
      } else {
        low[v] = Math.min(low[v], seen[w]);
        if ((depth[v] - depth[w]) % 2 === 0) turns[v] = 1;
      }
    }
  }
  const part = ints(), group = ints(), allSize = new Float64Array(n + 1), evenSize = new Float64Array(n + 1);
  for (const v of order) {
    part[v] = low[v] === seen[v] ? v : part[parent[v]];
    if (turns[v]) odd[part[v]] = 1;
  }
  for (const v of order) {
    allSize[top[v]]++;
    if (odd[part[v]]) continue;
    const p = parent[v];
    group[v] = p !== 0 && !odd[part[p]] ? group[p] : v;
    evenSize[group[v]]++;
  }
  let answer = 0;
  for (let v = 1; v <= n; v++) answer += (allSize[v] * (allSize[v] - 1)) / 2 - (evenSize[v] * (evenSize[v] - 1)) / 2;
  return answer;
}

const [n, m] = data;
const x = [], y = [];
for (let i = 0; i < m; i++) {
  x.push(data[2 + 2 * i]);
  y.push(data[3 + 2 * i]);
}
console.log(String(flexiblePairs(n, m, x, y)));
