const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a is 0-based; change j sets panel p[j] (1-based) to w[j]. Return the answers.
function bestEarnings(n, a, p, w) {
  const low = -Infinity;
  const leaf = (x) => [0, x, low, 0, low, x, 0, low, low];
  let size = 1;
  while (size < n) size *= 2;
  const tree = Array.from({ length: 2 * size }, () => [0, low, low, low, 0, low, low, low, 0]);
  for (let i = 0; i < n; i++) tree[size + i] = leaf(a[i]);
  const join = (node) => {
    const s = tree[2 * node], t = tree[2 * node + 1], r = tree[node];
    for (let i = 0; i < 9; i += 3)
      for (let j = 0; j < 3; j++)
        r[i + j] = Math.max(s[i] + t[j], s[i + 1] + t[3 + j], s[i + 2] + t[6 + j]);
  };
  for (let node = size - 1; node > 0; node--) join(node);
  const answers = [];
  for (let j = 0; j < p.length; j++) {
    let node = size + p[j] - 1;
    tree[node] = leaf(w[j]);
    for (node >>= 1; node; node >>= 1) join(node);
    answers.push(Math.max(tree[1][0], tree[1][4], tree[1][8]));
  }
  return answers;
}

const n = data[0];
const q = data[1];
const p = [], w = [];
for (let j = 0; j < q; j++) {
  p.push(data[n + 2 + 2 * j]);
  w.push(data[n + 3 + 2 * j]);
}
console.log(bestEarnings(n, data.slice(2, n + 2), p, w).join("\n"));
