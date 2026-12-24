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

// parent number of every number (0 for the top), and the numbers from the top downwards
function scan(root) {
  const up = new Int32Array(100001);
  const q = [root];
  for (let h = 0; h < q.length; h++) {
    for (const child of [q[h].left, q[h].right]) {
      if (child === null) continue;
      up[child.val] = q[h].val;
      q.push(child);
    }
  }
  return { up, order: q.map((node) => node.val) };
}

// Return the node reached after t steps on the path from a to b (b if the path is shorter).
function jointAfter(root, a, b, t) {
  const { up } = scan(root);
  const left = [];
  const right = [];
  for (let v = a; v !== 0; v = up[v]) left.push(v);
  for (let v = b; v !== 0; v = up[v]) right.push(v);
  let turn = 0;
  while (left.length && right.length && left[left.length - 1] === right[right.length - 1]) {
    turn = left.pop();
    right.pop();
  }
  const way = [...left, turn, ...right.reverse()];
  return way[Math.min(t, way.length - 1)];
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const rest = data.slice(m + 1);
console.log(jointAfter(root, rest[0], rest[1], rest[2]));
