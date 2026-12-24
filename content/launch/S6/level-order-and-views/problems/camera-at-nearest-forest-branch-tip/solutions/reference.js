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

// Return the tag of the nearest tip and the branches climbed to it.
function nearestTip(root) {
  let row = [root];
  for (let climbed = 0; ; climbed++) {
    const next = [];
    for (const node of row) {
      if (!node.left && !node.right) return [node.val, climbed];
      if (node.left) next.push(node.left);
      if (node.right) next.push(node.right);
    }
    row = next;
  }
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(nearestTip(root).join(" "));
