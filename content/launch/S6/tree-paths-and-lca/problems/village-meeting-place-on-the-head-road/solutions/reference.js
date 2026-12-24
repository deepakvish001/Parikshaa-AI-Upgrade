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

// Return [node, total]: the lowest node above all homes, and the sum of their distances to it.
function meetingPlace(root, homes) {
  const { up, order } = scan(root);
  const have = new Int32Array(100001);
  for (const h of homes) have[h] = 1;
  const k = homes.length;
  let meet = 0;
  let total = 0;
  for (let i = order.length - 1; i >= 0; i--) {
    const v = order[i];
    if (have[v] === k && meet === 0) meet = v;
    if (have[v] < k) total += have[v];
    if (up[v]) have[up[v]] += have[v];
  }
  return [meet, total];
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const rest = data.slice(m + 1);
console.log(meetingPlace(root, rest.slice(1, 1 + rest[0])).join(" "));
