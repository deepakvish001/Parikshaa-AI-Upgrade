const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Signal i has cables from the points first[i]..last[i]. Return the answers for 1..n.
function darkSignals(n, first, last) {
  const up = new Int32Array(n + 1), jump = new Int32Array(n + 1), depth = new Int32Array(n + 1);
  // lowest common ancestor with one long jump a node
  const meet = (a, b) => {
    if (depth[a] < depth[b]) [a, b] = [b, a];
    while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : up[a];
    while (a !== b) {
      const far = jump[a] !== jump[b];
      a = far ? jump[a] : up[a];
      b = far ? jump[b] : up[b];
    }
    return a;
  };
  const shallow = (a, b) => (depth[a] <= depth[b] ? a : b);
  // table[k][j]: the shallowest of meet(i - 1, i) for the 2^k values i that end at j
  const table = [];
  for (let k = 0; 1 << k <= n; k++) table.push(new Int32Array(n + 1));
  for (let i = 1; i <= n; i++) {
    const l = first[i], r = last[i];
    let p = l;
    if (l < r) {
      const k = 31 - Math.clz32(r - l);
      p = shallow(table[k][r], table[k][l + (1 << k)]);
    }
    up[i] = p;
    depth[i] = depth[p] + 1;
    const j = jump[p];
    jump[i] = depth[p] - depth[j] === depth[j] - depth[jump[j]] ? jump[j] : p;
    table[0][i] = meet(i - 1, i);
    for (let k = 0; 2 << k <= i; k++) table[k + 1][i] = shallow(table[k][i], table[k][i - (1 << k)]);
  }
  const below = new Array(n + 1).fill(0);
  for (let i = n; i >= 1; i--) below[up[i]] += below[i] + 1;
  return below.slice(1);
}

const first = [0], last = [0];
for (let i = 1; i <= data[0]; i++) {
  first.push(data[2 * i - 1]);
  last.push(data[2 * i]);
}
console.log(darkSignals(data[0], first, last).join(" "));
