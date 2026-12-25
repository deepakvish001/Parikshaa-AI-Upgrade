const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// links is an array of [u, v]. Return "TREE", "LOOP", "APART" or "BOTH".
function checkWiring(n, links) {
  const parent = new Int32Array(n + 1);
  for (let i = 0; i <= n; i++) parent[i] = i;
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  let groups = n;
  let loop = false;
  for (const [u, v] of links) {
    const a = find(u);
    const b = find(v);
    if (a === b) {
      loop = true;
    } else {
      parent[a] = b;
      groups--;
    }
  }
  if (loop) return groups > 1 ? "BOTH" : "LOOP";
  return groups > 1 ? "APART" : "TREE";
}

const n = data[0];
const links = [];
for (let i = 0; i < data[1]; i++) links.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(checkWiring(n, links));
