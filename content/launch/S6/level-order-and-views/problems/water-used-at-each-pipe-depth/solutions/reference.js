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

// Return the total buckets of each depth, depth 0 first.
function depthTotals(root) {
  const totals = [];
  let row = [root];
  while (row.length) {
    const next = [];
    let total = 0;
    for (const node of row) {
      total += node.val;
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    totals.push(total);
    row = next;
  }
  return totals;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(depthTotals(root).join(" "));
