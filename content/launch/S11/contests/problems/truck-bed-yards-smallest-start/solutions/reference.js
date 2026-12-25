const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const NOTHING = [0, -Infinity, Infinity];

// first f, then g; each is [a, lo, hi]
function join(f, g) {
  return [f[0] + g[0], Math.min(g[2], Math.max(g[1], f[1] + g[0])), Math.min(g[2], Math.max(g[1], f[2] + g[0]))];
}

// a and h are indexed 1..n, roads holds [u, v], ops holds [kind, p, r, s]. Return the answers of kind 2.
function answerTrips(n, a, h, roads, ops) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of roads) {
    near[u].push(v);
    near[v].push(u);
  }
  const parent = new Int32Array(n + 1);
  const depth = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const head = new Int32Array(n + 1);
  const pos = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const w = order[i];
    for (const z of near[w])
      if (z !== parent[w]) {
        parent[z] = w;
        depth[z] = depth[w] + 1;
        order.push(z);
      }
  }
  for (let i = n - 1; i > 0; i--) {
    const w = order[i];
    const p = parent[w];
    size[p] += size[w];
    if (!heavy[p] || size[w] > size[heavy[p]]) heavy[p] = w;
  }
  let used = 0;
  for (const w of order)
    if (w === 1 || heavy[parent[w]] !== w)
      for (let z = w; z; z = heavy[z]) {
        head[z] = w;
        pos[z] = used++;
      }
  let base = 1;
  while (base < n) base *= 2;
  const down = new Array(2 * base).fill(NOTHING);
  const up = new Array(2 * base).fill(NOTHING);
  for (let w = 1; w <= n; w++) down[base + pos[w]] = up[base + pos[w]] = [a[w], 0, h[w]];
  for (let i = base - 1; i > 0; i--) {
    down[i] = join(down[2 * i], down[2 * i + 1]);
    up[i] = join(up[2 * i + 1], up[2 * i]);
  }
  const stretch = (left, right, backwards) => {
    let low = NOTHING;
    let high = NOTHING;
    for (left += base, right += base + 1; left < right; left >>= 1, right >>= 1) {
      if (left & 1) {
        low = backwards ? join(up[left], low) : join(low, down[left]);
        left++;
      }
      if (right & 1) {
        --right;
        high = backwards ? join(high, up[right]) : join(down[right], high);
      }
    }
    return backwards ? join(high, low) : join(low, high);
  };
  const answers = [];
  for (const [kind, p, r, s] of ops) {
    if (kind === 1) {
      let i = base + pos[p];
      down[i] = up[i] = [r, 0, s];
      for (i >>= 1; i; i >>= 1) {
        down[i] = join(down[2 * i], down[2 * i + 1]);
        up[i] = join(up[2 * i + 1], up[2 * i]);
      }
      continue;
    }
    let u = p;
    let v = r;
    let first = NOTHING;
    let last = NOTHING;
    while (head[u] !== head[v]) {
      if (depth[head[u]] >= depth[head[v]]) {
        first = join(first, stretch(pos[head[u]], pos[u], true));
        u = parent[head[u]];
      } else {
        last = join(stretch(pos[head[v]], pos[v], false), last);
        v = parent[head[v]];
      }
    }
    if (depth[u] >= depth[v]) first = join(first, stretch(pos[v], pos[u], true));
    else first = join(first, stretch(pos[u], pos[v], false));
    const [add, lo, hi] = join(first, last);
    answers.push(hi < s ? -1 : lo >= s ? 0 : Math.max(0, s - add));
  }
  return answers;
}

const n = data[0];
const q = data[1];
const a = [0, ...data.slice(2, 2 + n)];
const h = [0, ...data.slice(2 + n, 2 + 2 * n)];
let at = 2 + 2 * n;
const roads = [];
for (let i = 0; i < n - 1; i++, at += 2) roads.push([data[at], data[at + 1]]);
const ops = [];
for (let j = 0; j < q; j++, at += 4) ops.push(data.slice(at, at + 4));
const out = answerTrips(n, a, h, roads, ops);
if (out.length) console.log(out.join("\n"));
