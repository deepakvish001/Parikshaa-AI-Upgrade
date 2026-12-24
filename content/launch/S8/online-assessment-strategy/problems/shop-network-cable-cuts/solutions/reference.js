const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// cut holds 1-based cable numbers. Return the cut off count after each cut.
function cutOff(n, u, v, cut) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  const root = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  const unite = (a, b) => {
    a = root(a);
    b = root(b);
    if (a === b) return;
    if (size[a] < size[b]) [a, b] = [b, a];
    parent[b] = a;
    size[a] += size[b];
  };
  const gone = new Set(cut);
  for (let i = 0; i < u.length; i++) if (!gone.has(i + 1)) unite(u[i], v[i]);
  const answer = new Array(cut.length);
  for (let k = cut.length - 1; k >= 0; k--) {
    answer[k] = n - size[root(1)];
    unite(u[cut[k] - 1], v[cut[k] - 1]);
  }
  return answer;
}

const n = data[0], m = data[1];
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(data[3 + 2 * i]);
  v.push(data[4 + 2 * i]);
}
console.log(cutOff(n, u, v, data.slice(3 + 2 * m)).join("\n"));
