const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function addAt(tree, i, v) {
  for (; i < tree.length; i += i & -i) tree[i] += v;
}
// a[0] is hour 1; queries holds [l, r]. Return one count for each question.
function steadyCallers(a, queries) {
  const n = a.length;
  const tree = new Int32Array(n + 1), last = new Int32Array(n + 1), before = new Int32Array(n + 1), low = new Int32Array(n + 1);
  const ending = Array.from({ length: n + 1 }, () => []);
  queries.forEach((p, k) => ending[p[1]].push(k));
  const out = new Array(queries.length);
  for (let r = 1; r <= n; r++) {
    const c = a[r - 1], p = last[c];
    if (p) {
      addAt(tree, low[c] + 1, -1);
      addAt(tree, p + 1, 1);
      if (before[c] && r - p !== p - before[c]) low[c] = before[c];
    }
    addAt(tree, low[c] + 1, 1);
    addAt(tree, r + 1, -1);
    before[c] = p;
    last[c] = r;
    for (const k of ending[r]) {
      let total = 0;
      for (let i = queries[k][0]; i > 0; i &= i - 1) total += tree[i];
      out[k] = total;
    }
  }
  return out;
}

const n = data[0], q = data[1];
const a = data.slice(2, 2 + n);
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
console.log(steadyCallers(a, queries).join("\n"));
