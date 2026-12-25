const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] is the parent of office i, for i = 2..n. Return "YES" or "NO" for each [u, v].
function officeInside(n, parent, queries) {
  const head = new Int32Array(n + 1);
  const next = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) {
    next[i] = head[parent[i]];
    head[parent[i]] = i;
  }
  const enter = new Int32Array(n + 1);
  const leave = new Int32Array(n + 1);
  const stack = [1];
  let clock = 0;
  while (stack.length > 0) {
    const x = stack.pop();
    if (x > 0) {
      enter[x] = ++clock;
      stack.push(-x);
      for (let c = head[x]; c !== 0; c = next[c]) stack.push(c);
    } else {
      leave[-x] = clock;
    }
  }
  return queries.map(([u, v]) => (enter[u] <= enter[v] && enter[v] <= leave[u] ? "YES" : "NO"));
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[n + 1 + 2 * k], data[n + 2 + 2 * k]]);
console.log(officeInside(n, parent, queries).join("\n"));
