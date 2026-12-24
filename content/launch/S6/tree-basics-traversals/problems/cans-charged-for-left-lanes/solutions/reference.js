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
// Return the total rupees: cans at each lane end times the left lanes on its way.
function porterBill(root) {
  let total = 0;
  const walk = (node, lefts) => {
    if (node.left === null && node.right === null) total += node.val * lefts;
    if (node.left !== null) walk(node.left, lefts + 1);
    if (node.right !== null) walk(node.right, lefts);
  };
  walk(root, 0);
  return total;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(porterBill(root));
