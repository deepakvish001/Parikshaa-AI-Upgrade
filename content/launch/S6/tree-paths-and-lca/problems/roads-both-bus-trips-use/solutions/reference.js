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

// the lower end of every road on the way from x to y
function roadEnds(up, x, y) {
  const left = [];
  const right = [];
  for (; x !== 0; x = up[x]) left.push(x);
  for (; y !== 0; y = up[y]) right.push(y);
  while (left.length && right.length && left[left.length - 1] === right[right.length - 1]) {
    left.pop();
    right.pop();
  }
  return left.concat(right);
}

// Return the number of edges that lie on both the a-b path and the c-d path.
function sharedRoads(root, a, b, c, d) {
  const { up } = scan(root);
  const used = new Set(roadEnds(up, a, b));
  return roadEnds(up, c, d).filter((v) => used.has(v)).length;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const rest = data.slice(m + 1);
console.log(sharedRoads(root, rest[0], rest[1], rest[2], rest[3]));
