const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

// cables[i] is [a, b]. Return the number of networks after each cable.
function networkCounts(n, cables) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  let groups = n;
  const counts = [];
  for (const [a, b] of cables) {
    let ra = root(parent, a);
    let rb = root(parent, b);
    if (ra !== rb) {
      if (size[ra] < size[rb]) [ra, rb] = [rb, ra];
      parent[rb] = ra;
      size[ra] += size[rb];
      groups--;
    }
    counts.push(groups);
  }
  return counts;
}

const n = data[0];
const cables = [];
for (let i = 0; i < data[1]; i++) cables.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(networkCounts(n, cables).join("\n"));
