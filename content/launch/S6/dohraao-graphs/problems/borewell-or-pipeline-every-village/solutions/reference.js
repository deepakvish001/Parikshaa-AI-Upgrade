const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestWater(n, wells, pipes) {
  const links = pipes.map(([u, v, c]) => [c, u, v]);
  for (let i = 0; i < n; i++) links.push([wells[i], 0, i + 1]);
  links.sort((a, b) => a[0] - b[0]);
  const parent = new Int32Array(n + 1);
  for (let i = 0; i <= n; i++) parent[i] = i;
  const findRoot = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let total = 0;
  for (const [c, u, v] of links) {
    const a = findRoot(u), b = findRoot(v);
    if (a !== b) {
      parent[a] = b;
      total += c;
    }
  }
  return total;
}

const [n, m] = data;
const wells = data.slice(2, 2 + n);
const pipes = [];
for (let i = 0; i < m; i++) pipes.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(cheapestWater(n, wells, pipes));
