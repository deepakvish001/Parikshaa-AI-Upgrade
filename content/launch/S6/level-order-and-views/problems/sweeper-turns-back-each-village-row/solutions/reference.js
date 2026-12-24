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

// Return the corners in sweeping order: row 0, then row 1 right to left, row 2 left to right, and so on.
function sweepOrder(root) {
  const order = [];
  let row = [root];
  let backwards = false;
  while (row.length) {
    for (let i = 0; i < row.length; i++) order.push(row[backwards ? row.length - 1 - i : i].val);
    const next = [];
    for (const node of row) {
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    row = next;
    backwards = !backwards;
  }
  return order;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(sweepOrder(root).join(" "));
