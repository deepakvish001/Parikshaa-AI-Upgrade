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

// Return [node, time]: the node farthest from its nearest camp, smallest number on a tie.
function lastHut(root, camps) {
  const { up, order } = scan(root);
  const near = links(up, order);
  const minute = new Map(camps.map((c) => [c, 0]));
  const reached = camps.slice();
  for (let h = 0; h < reached.length; h++) {
    const v = reached[h];
    for (const w of near[v]) {
      if (minute.has(w)) continue;
      minute.set(w, minute.get(v) + 1);
      reached.push(w);
    }
  }
  let best = reached[0];
  for (const v of reached)
    if (minute.get(v) > minute.get(best) || (minute.get(v) === minute.get(best) && v < best)) best = v;
  return [best, minute.get(best)];
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const rest = data.slice(m + 1);
console.log(lastHut(root, rest.slice(1, 1 + rest[0])).join(" "));
