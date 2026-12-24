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

// the numbers directly joined to every number
function links(up, order) {
  const near = [];
  for (const v of order) near[v] = [];
  for (let i = 1; i < order.length; i++) {
    near[order[i]].push(up[order[i]]);
    near[up[order[i]]].push(order[i]);
  }
  return near;
}

// distances from start, and the last node reached
function search(near, start) {
  const far = new Int32Array(100001).fill(-1);
  far[start] = 0;
  const q = [start];
  for (let h = 0; h < q.length; h++)
    for (const w of near[q[h]])
      if (far[w] < 0) {
        far[w] = far[q[h]] + 1;
        q.push(w);
      }
  return [far, q[q.length - 1]];
}

// Return, for every start node, the distance to the node farthest from it.
function hearTimes(root, starts) {
  const { up, order } = scan(root);
  const near = links(up, order);
  const firstEnd = search(near, order[0])[1];
  const [fromFirst, secondEnd] = search(near, firstEnd);
  const [fromSecond] = search(near, secondEnd);
  return starts.map((s) => Math.max(fromFirst[s], fromSecond[s]));
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const rest = data.slice(m + 1);
console.log(hearTimes(root, rest.slice(1, 1 + rest[0])).join(" "));
