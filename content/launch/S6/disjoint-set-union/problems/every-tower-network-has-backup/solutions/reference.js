const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

// cables[i] is [a, b]. Return the number of cables needed, 0, or -1.
function backupReady(n, generators, cables) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  const power = new Array(n + 1).fill(false);
  for (const t of generators) power[t] = true;
  let dark = n - generators.length;
  if (dark === 0) return 0;
  for (let i = 0; i < cables.length; i++) {
    let ra = root(parent, cables[i][0]);
    let rb = root(parent, cables[i][1]);
    if (ra !== rb) {
      if (size[ra] < size[rb]) [ra, rb] = [rb, ra];
      if (!(power[ra] && power[rb])) dark--;
      power[ra] = power[ra] || power[rb];
      parent[rb] = ra;
      size[ra] += size[rb];
    }
    if (dark === 0) return i + 1;
  }
  return -1;
}

const [n, g, m] = data;
const generators = data.slice(3, 3 + g);
const cables = [];
for (let i = 0; i < m; i++) cables.push([data[3 + g + 2 * i], data[4 + g + 2 * i]]);
console.log(backupReady(n, generators, cables));
