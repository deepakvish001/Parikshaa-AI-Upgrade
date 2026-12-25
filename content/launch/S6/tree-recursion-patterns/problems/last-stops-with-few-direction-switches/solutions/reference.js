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

// Return the number of leaves whose path from the root changes direction at most k times.
function easyLastStops(root, k) {
  let total = 0;
  const stack = [[root, 0, 0]];
  while (stack.length > 0) {
    const [node, side, turns] = stack.pop();
    if (!node.left && !node.right && turns <= k) total++;
    if (node.left) stack.push([node.left, 1, turns + (side === 2 ? 1 : 0)]);
    if (node.right) stack.push([node.right, 2, turns + (side === 1 ? 1 : 0)]);
  }
  return total;
}

let pos = 0;
const rootM = data[pos++];
const root = build(data.slice(pos, pos + rootM));
pos += rootM;
const k = data[pos++];
console.log(String(easyLastStops(root, k)));
