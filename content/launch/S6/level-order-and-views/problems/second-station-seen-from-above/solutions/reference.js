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

// Return the second station of each position from west to east, or -1 alone.
function secondStations(root) {
  const seen = new Map();
  const second = new Map();
  const todo = [[root, 0]];
  for (let i = 0; i < todo.length; i++) {
    const [node, x] = todo[i];
    seen.set(x, (seen.get(x) || 0) + 1);
    if (seen.get(x) === 2) second.set(x, node.val);
    if (node.left) todo.push([node.left, x - 1]);
    if (node.right) todo.push([node.right, x + 1]);
  }
  const out = [...second.keys()].sort((a, b) => a - b).map((x) => second.get(x));
  return out.length ? out : [-1];
}

const m = data[0];
const root = build(data.slice(1, m + 1));
console.log(secondStations(root).join(" "));
