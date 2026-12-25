const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] is the parent of junction i (i = 2..n); events[j] = [t, v]. Return the answers of t = 2.
function sharedHub(n, parent, events) {
  const size = new Int32Array(n + 1).fill(1);
  const first = new Int32Array(n + 1);
  const nextFree = new Int32Array(n + 1).fill(1);
  for (let i = n; i >= 2; i--) size[parent[i]] += size[i];
  for (let i = 2; i <= n; i++) {
    first[i] = nextFree[parent[i]];
    nextFree[parent[i]] += size[i];
    nextFree[i] = first[i] + 1;
  }
  let width = 1;
  while (width < n) width *= 2;
  const low = new Int32Array(2 * width).fill(n + 1);
  const many = new Int32Array(2 * width).fill(1);
  const add = new Int32Array(2 * width);
  for (let x = 0; x < n; x++) low[width + x] = 0;
  function pull(node) {
    const a = low[2 * node];
    const b = low[2 * node + 1];
    low[node] = Math.min(a, b) + add[node];
    many[node] = (a <= b ? many[2 * node] : 0) + (b <= a ? many[2 * node + 1] : 0);
  }
  for (let node = width - 1; node > 0; node--) pull(node);
  function bump(node, delta) {
    low[node] += delta;
    add[node] += delta;
  }
  function change(left, right, delta) {
    for (let l = left + width, r = right + width + 1; l < r; l >>= 1, r >>= 1) {
      if (l & 1) bump(l++, delta);
      if (r & 1) bump(--r, delta);
    }
    for (let node = (left + width) >> 1; node > 0; node >>= 1) pull(node);
    for (let node = (right + width) >> 1; node > 0; node >>= 1) pull(node);
  }
  function ask(left, right) {
    const parts = [];
    for (let l = left + width, r = right + width + 1; l < r; l >>= 1, r >>= 1) {
      if (l & 1) parts.push(l++);
      if (r & 1) parts.push(--r);
    }
    let best = Infinity;
    let total = 0;
    for (const node of parts) {
      let value = low[node];
      for (let up = node >> 1; up > 0; up >>= 1) value += add[up];
      if (value < best) {
        best = value;
        total = many[node];
      } else if (value === best) {
        total += many[node];
      }
    }
    return total;
  }
  const opened = new Uint8Array(n + 1);
  const answers = [];
  for (const [t, v] of events) {
    const left = first[v];
    const right = first[v] + size[v] - 1;
    if (t === 1) {
      opened[v] ^= 1;
      change(left, right, opened[v] ? 1 : -1);
    } else {
      answers.push(ask(left, right));
    }
  }
  return answers;
}

const n = data[0];
const q = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const events = [];
for (let i = 0; i < q; i++) events.push([data[n + 1 + 2 * i], data[n + 2 + 2 * i]]);
console.log(sharedHub(n, parent, events).join("\n"));
