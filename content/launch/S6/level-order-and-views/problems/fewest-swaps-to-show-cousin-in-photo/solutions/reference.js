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

// Return a list with the fewest child swaps that make x the rightmost of its row.
function minSwaps(root, x) {
  const order = [root];
  const parent = new Map();
  const depth = new Map([[root, 0]]);
  for (let i = 0; i < order.length; i++) {
    const node = order[i];
    for (const child of [node.left, node.right]) {
      if (child) {
        parent.set(child, node);
        depth.set(child, depth.get(node) + 1);
        order.push(child);
      }
    }
  }
  const height = new Map([[null, -1]]);
  let target = null;
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    height.set(node, 1 + Math.max(height.get(node.left), height.get(node.right)));
    if (node.val === x) target = node;
  }
  let swaps = 0;
  let below = target;
  for (let node = parent.get(target); node; node = parent.get(node)) {
    const other = below === node.left ? node.right : node.left;
    if (below === node.left && height.get(other) >= depth.get(target) - depth.get(node) - 1) swaps++;
    below = node;
  }
  return [swaps];
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(minSwaps(root, data[m + 1]).join(" "));
