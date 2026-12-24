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

// Return the noticed joint of each spot, leftmost spot first.
function dripMap(root) {
  const low = new Map();
  const todo = [[root, 0, 0]];
  for (let i = 0; i < todo.length; i++) {
    const [node, x, depth] = todo[i];
    const old = low.get(x);
    if (!old || depth > old[0] || (depth === old[0] && node.val < old[1])) low.set(x, [depth, node.val]);
    if (node.left) todo.push([node.left, x - 1, depth + 1]);
    if (node.right) todo.push([node.right, x + 2, depth + 1]);
  }
  return [...low.keys()].sort((a, b) => a - b).map((x) => low.get(x)[1]);
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(dripMap(root).join(" "));
