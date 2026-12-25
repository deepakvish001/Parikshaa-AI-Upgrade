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

// Return the number of edges on the path between nodes a and b.
function piecesBetween(root, a, b) {
  const { up } = scan(root);
  const stepsFromA = new Map();
  for (let v = a, i = 0; v !== 0; v = up[v], i++) stepsFromA.set(v, i);
  let v = b;
  let total = 0;
  while (!stepsFromA.has(v)) {
    v = up[v];
    total++;
  }
  return total + stepsFromA.get(v);
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const rest = data.slice(m + 1);
console.log(piecesBetween(root, rest[0], rest[1]));
