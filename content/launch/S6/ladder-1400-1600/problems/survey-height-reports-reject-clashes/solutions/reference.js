const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function findRoot(parent, above, x) {
  const path = [];
  while (parent[x] !== x) {
    path.push(x);
    x = parent[x];
  }
  let total = 0;
  for (let i = path.length - 1; i >= 0; i--) {
    total += above[path[i]];
    above[path[i]] = total;
    parent[path[i]] = x;
  }
  return x;
}
// lines[i] is [1, a, b, d] or [2, a, b]. Returns the output lines.
function heightReports(n, lines) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const above = new Array(n + 1).fill(0);
  const out = [];
  let thrown = 0;
  for (const [kind, a, b, d] of lines) {
    const ra = findRoot(parent, above, a);
    const rb = findRoot(parent, above, b);
    if (kind === 2) {
      out.push(ra === rb ? String(above[b] - above[a]) : "unknown");
    } else if (ra !== rb) {
      parent[rb] = ra;
      above[rb] = above[a] + d - above[b];
    } else if (above[b] - above[a] !== d) {
      thrown++;
    }
  }
  out.push(String(thrown));
  return out;
}

const n = data[0];
const q = data[1];
const lines = [];
let pos = 2;
for (let i = 0; i < q; i++) {
  const size = data[pos] === 1 ? 4 : 3;
  lines.push(data.slice(pos, pos + size));
  pos += size;
}
console.log(heightReports(n, lines).join("\n"));
