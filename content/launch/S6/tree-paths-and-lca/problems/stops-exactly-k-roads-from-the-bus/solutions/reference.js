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

// Return the sorted numbers of all nodes exactly k edges from node s.
function stopsAway(root, s, k) {
  const { up, order } = scan(root);
  const near = links(up, order);
  const seen = new Set([s]);
  let ring = [s];
  for (let road = 1; road <= k && ring.length > 0; road++) {
    const nxt = [];
    for (const v of ring)
      for (const w of near[v])
        if (!seen.has(w)) {
          seen.add(w);
          nxt.push(w);
        }
    ring = nxt;
  }
  return ring.sort((x, y) => x - y);
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const rest = data.slice(m + 1);
const found = stopsAway(root, rest[0], rest[1]);
console.log(found.length ? found.join(" ") : "-1");
