const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each line is [1, a, b, w] or [2, a, b]. Return the output lines.
function weighBoxes(n, lines) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const extra = new Array(n + 1).fill(0);
  const find = (x) => {
    const path = [];
    while (parent[x] !== x) {
      path.push(x);
      x = parent[x];
    }
    let total = 0;
    for (let i = path.length - 1; i >= 0; i--) {
      total += extra[path[i]];
      extra[path[i]] = total;
      parent[path[i]] = x;
    }
    return x;
  };
  const out = [];
  let thrown = 0;
  for (const [kind, a, b, w] of lines) {
    const ra = find(a);
    const rb = find(b);
    if (kind === 2) out.push(ra === rb ? String(extra[b] - extra[a]) : "?");
    else if (ra === rb) {
      if (extra[b] - extra[a] !== w) thrown++;
    } else {
      parent[rb] = ra;
      extra[rb] = extra[a] + w - extra[b];
    }
  }
  out.push(String(thrown));
  return out;
}

const [n, q] = data;
const lines = [];
let at = 2;
for (let i = 0; i < q; i++) {
  const size = data[at] === 1 ? 4 : 3;
  lines.push(data.slice(at, at + size));
  at += size;
}
console.log(weighBoxes(n, lines).join("\n"));
