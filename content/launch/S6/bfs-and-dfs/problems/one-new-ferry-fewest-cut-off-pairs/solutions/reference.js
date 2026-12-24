const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest cut off pairs after adding at most one ferry.
function cutOffPairs(n, u, v) {
  const ferry = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < u.length; i++) {
    ferry[u[i]].push(v[i]);
    ferry[v[i]].push(u[i]);
  }
  const seen = new Int32Array(n + 1);
  const sizes = [];
  for (let start = 1; start <= n; start++) {
    if (seen[start]) continue;
    seen[start] = 1;
    const todo = [start];
    let members = 0;
    while (todo.length) {
      const x = todo.pop();
      members++;
      for (const y of ferry[x])
        if (!seen[y]) {
          seen[y] = 1;
          todo.push(y);
        }
    }
    sizes.push(members);
  }
  sizes.sort((a, b) => b - a);
  if (sizes.length > 1) {
    sizes[0] += sizes[1];
    sizes[1] = 0;
  }
  let answer = (n * (n - 1)) / 2;
  for (const z of sizes) answer -= (z * (z - 1)) / 2;
  return answer;
}

const [n, m] = data;
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 2 * i]);
  v.push(data[3 + 2 * i]);
}
console.log(cutOffPairs(n, u, v));
