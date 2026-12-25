const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] for camps i = 2..n, sacks[i] for camps 1..n; events: [kind, u, x]. Return one letter per game.
function sackGame(n, parent, sacks, k, events) {
  const head = new Int32Array(n + 1);
  const next = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) {
    next[i] = head[parent[i]];
    head[parent[i]] = i;
  }
  const depth = new Int32Array(n + 1);
  const enter = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const order = [];
  const todo = [1];
  while (todo.length) {
    const u = todo.pop();
    enter[u] = order.length;
    order.push(u);
    for (let c = head[u]; c; c = next[c]) {
      depth[c] = depth[u] + 1;
      todo.push(c);
    }
  }
  for (let i = n - 1; i > 0; i--) size[parent[order[i]]] += size[order[i]];
  const m = 2 * k;
  const tree = new Int32Array((n + 1) * m);
  const now = new Int32Array(n + 1);
  const change = (u, x) => {
    const delta = now[u] ^ x;
    now[u] = x;
    if (!delta) return;
    for (let j = 0; j < k; j++) {
      const lane = (((depth[u] - 1 - j) % m) + m) % m;
      for (let i = enter[u] + 1; i <= n; i += i & -i) tree[i * m + lane] ^= delta;
    }
  };
  for (let u = 1; u <= n; u++) change(u, sacks[u]);
  const out = [];
  for (const [kind, u, x] of events) {
    if (kind === 1) {
      change(u, x);
    } else {
      const lane = depth[u] % m;
      let value = 0;
      for (let i = enter[u] + size[u]; i > 0; i &= i - 1) value ^= tree[i * m + lane];
      for (let i = enter[u]; i > 0; i &= i - 1) value ^= tree[i * m + lane];
      out.push(value ? "A" : "B");
    }
  }
  return out.join("");
}

const n = data[0];
const q = data[1];
const k = data[2];
const parent = [0, 0, ...data.slice(3, 3 + n - 1)];
const sacks = [0, ...data.slice(2 + n, 2 + 2 * n)];
let at = 2 + 2 * n;
const events = [];
for (let i = 0; i < q; i++) {
  if (data[at] === 1) {
    events.push([1, data[at + 1], data[at + 2]]);
    at += 3;
  } else {
    events.push([2, data[at + 1], 0]);
    at += 2;
  }
}
console.log(sackGame(n, parent, sacks, k, events));
