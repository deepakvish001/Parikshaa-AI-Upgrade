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

// Return [node, total]: the node with the smallest sum of distances to a, b and c, and that sum.
function bestHouse(root, a, b, c) {
  const { up, order } = scan(root);
  const depth = new Int32Array(100001);
  depth[0] = -1;
  for (const v of order) depth[v] = depth[up[v]] + 1;
  let best = 0;
  let apartSum = 0;
  for (const [x, y] of [[a, b], [b, c], [a, c]]) {
    let p = x;
    let q = y;
    while (p !== q) {
      if (depth[p] >= depth[q]) p = up[p];
      else q = up[q];
    }
    apartSum += depth[x] + depth[y] - 2 * depth[p];
    if (depth[p] > depth[best]) best = p;
  }
  return [best, apartSum / 2];
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const rest = data.slice(m + 1);
console.log(bestHouse(root, rest[0], rest[1], rest[2]).join(" "));
