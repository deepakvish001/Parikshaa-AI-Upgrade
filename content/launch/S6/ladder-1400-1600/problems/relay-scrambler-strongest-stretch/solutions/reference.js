const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], mask[i] are for towers 2..n. Return the answers for towers 2..n.
function bestStretch(n, L, parent, mask) {
  const first = new Int32Array(n + 1);
  const nxt = new Int32Array(n + 1);
  const value = new Int32Array(n + 1);
  for (let i = n; i >= 2; i--) {
    nxt[i] = first[parent[i]];
    first[parent[i]] = i;
  }
  for (let i = 2; i <= n; i++) value[i] = value[parent[i]] ^ mask[i];
  const child = new Int32Array(2 * (n * 21 + 2));
  const cnt = new Int32Array(n * 21 + 2);
  let used = 1;
  const change = (x, delta) => {
    let node = 0;
    for (let bit = 19; bit >= 0; bit--) {
      const slot = 2 * node + ((x >> bit) & 1);
      if (!child[slot]) child[slot] = used++;
      node = child[slot];
      cnt[node] += delta;
    }
  };
  const query = (x) => {
    let node = 0;
    let result = 0;
    for (let bit = 19; bit >= 0; bit--) {
      const side = (x >> bit) & 1;
      const want = child[2 * node + 1 - side];
      if (want && cnt[want]) {
        node = want;
        result |= 1 << bit;
      } else node = child[2 * node + side];
    }
    return result;
  };
  const answer = new Array(n - 1).fill(0);
  const path = [];
  const todo = [1];
  while (todo.length) {
    const code = todo.pop();
    const leaving = code < 0;
    const v = Math.abs(code);
    const d = leaving ? path.length - 1 : path.length;
    const old = d - L - 1;
    if (leaving) {
      path.pop();
      if (d > 0) change(value[path[d - 1]], -1);
      if (old >= 0) change(value[path[old]], 1);
      continue;
    }
    if (d > 0) change(value[path[d - 1]], 1);
    if (old >= 0) change(value[path[old]], -1);
    if (d > 0) answer[v - 2] = query(value[v]);
    path.push(v);
    todo.push(-v);
    for (let c = first[v]; c; c = nxt[c]) todo.push(c);
  }
  return answer;
}

const n = data[0];
const L = data[1];
const parent = [0, 0];
const mask = [0, 0];
for (let i = 2; i <= n; i++) {
  parent.push(data[2 * i - 2]);
  mask.push(data[2 * i - 1]);
}
console.log(bestStretch(n, L, parent, mask).join(" "));
