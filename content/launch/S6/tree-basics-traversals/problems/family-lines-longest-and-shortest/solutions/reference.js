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
// Return the longest family line minus the shortest one.
function lineGap(root) {
  let low = 1e9;
  let high = 0;
  const walk = (node, depth) => {
    if (node.left === null && node.right === null) {
      low = Math.min(low, depth);
      high = Math.max(high, depth);
    }
    if (node.left !== null) walk(node.left, depth + 1);
    if (node.right !== null) walk(node.right, depth + 1);
  };
  walk(root, 1);
  return high - low;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(lineGap(root));
