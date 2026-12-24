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

// Return the length of the shortest walk from s that visits all wanted nodes and may end anywhere.
function shortestRide(root, s, wanted) {
  const { up, order } = scan(root);
  const near = links(up, order);
  const back = new Int32Array(100001);
  const far = new Int32Array(100001).fill(-1);
  far[s] = 0;
  const q = [s];
  for (let h = 0; h < q.length; h++) {
    const v = q[h];
    for (const w of near[v])
      if (far[w] < 0) {
        far[w] = far[v] + 1;
        back[w] = v;
        q.push(w);
      }
  }
  const needed = new Set([s]);
  let used = 0;
  let longest = 0;
  for (const target of wanted) {
    longest = Math.max(longest, far[target]);
    for (let v = target; !needed.has(v); v = back[v]) {
      needed.add(v);
      used++;
    }
  }
  return 2 * used - longest;
}

const m = data[0];
const root = build(data.slice(1, m + 1));
const rest = data.slice(m + 1);
console.log(shortestRide(root, rest[0], rest.slice(2, 2 + rest[1])));
