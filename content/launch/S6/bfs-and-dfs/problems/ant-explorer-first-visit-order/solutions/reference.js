const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the chambers in the order the ant first enters them.
function visitOrder(n, u, v) {
  const tunnel = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < u.length; i++) {
    tunnel[u[i]].push(v[i]);
    tunnel[v[i]].push(u[i]);
  }
  for (const row of tunnel) row.sort((a, b) => a - b);
  const seen = new Int32Array(n + 1);
  const read = new Int32Array(n + 1);
  const path = [1];
  const diary = [1];
  seen[1] = 1;
  while (path.length) {
    const x = path[path.length - 1];
    if (read[x] === tunnel[x].length) {
      path.pop();
      continue;
    }
    const y = tunnel[x][read[x]++];
    if (!seen[y]) {
      seen[y] = 1;
      diary.push(y);
      path.push(y);
    }
  }
  return diary;
}

const [n, m] = data;
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[2 + 2 * i]);
  v.push(data[3 + 2 * i]);
}
console.log(visitOrder(n, u, v).join(" "));
