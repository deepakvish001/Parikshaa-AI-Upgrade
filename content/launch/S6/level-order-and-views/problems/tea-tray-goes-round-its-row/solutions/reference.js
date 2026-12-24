const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a is the level order, -1 for no child
function build(a) {
  const make = (val) => ({ val, left: null, right: null });
  const root = make(a[0]);
  const q = [root];
  let i = 1;
  for (let h = 0; h < q.length; h++) {
    const node = q[h];
    if (i < a.length && a[i] !== -1) q.push((node.left = make(a[i])));
    i++;
    if (i < a.length && a[i] !== -1) q.push((node.right = make(a[i])));
    i++;
  }
  return root;
}

// Return, for every query (x, k), who holds the tray after k passes inside the row of x.
function teaHolders(root, queries) {
  const rows = [];
  const place = new Map();
  let row = [root];
  while (row.length) {
    row.forEach((node, i) => place.set(node.val, [rows.length, i]));
    rows.push(row.map((node) => node.val));
    const next = [];
    for (const node of row) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    row = next;
  }
  return queries.map(([x, k]) => {
    const [r, i] = place.get(x);
    return rows[r][(i + k) % rows[r].length];
  });
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const q = data[m + 1];
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[m + 2 + 2 * i], data[m + 3 + 2 * i]]);
console.log(teaHolders(root, queries).join(" "));
