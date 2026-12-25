const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];

// depth-first walk without recursion
function walk(n, a, b, root) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < a.length; i++) {
    near[a[i]].push(b[i]);
    near[b[i]].push(a[i]);
  }
  const up = new Int32Array(n + 1), tin = new Int32Array(n + 1), pos = new Int32Array(n + 1);
  const order = [root], stack = [root];
  tin[root] = 1;
  while (stack.length) {
    const v = stack[stack.length - 1];
    if (pos[v] === near[v].length) {
      stack.pop();
      continue;
    }
    const x = near[v][pos[v]++];
    if (tin[x]) continue;
    order.push(x);
    tin[x] = order.length;
    up[x] = v;
    stack.push(x);
  }
  return { order, up, tin };
}

// w[1..n] are the people, road i joins a[i] and b[i]. Return the smallest difference or -1.
function fairestSplit(n, w, a, b) {
  const { order, up } = walk(n, a, b, 1);
  const half = 2 ** 26; // a code is two random numbers of 26 bits
  const high = new Int32Array(n + 1), low = new Int32Array(n + 1), crowd = Int32Array.from(w);
  const cuts = [];
  for (let i = 0; i < a.length; i++) {
    if (up[a[i]] === b[i] || up[b[i]] === a[i]) continue;
    const x = Math.floor(Math.random() * half), y = Math.floor(Math.random() * half);
    high[a[i]] ^= x;
    high[b[i]] ^= x;
    low[a[i]] ^= y;
    low[b[i]] ^= y;
    cuts.push({ code: x * half + y, people: 0 });
  }
  for (let i = n - 1; i > 0; i--) {
    const v = order[i], p = up[v];
    high[p] ^= high[v];
    low[p] ^= low[v];
    crowd[p] += crowd[v];
    cuts.push({ code: high[v] * half + low[v], people: crowd[v] });
  }
  cuts.sort((x, y) => x.code - y.code || x.people - y.people);
  const total = crowd[1];
  let best = total, i = 0;
  for (let j = 0; j < cuts.length; j++) {
    const { code, people } = cuts[j];
    if (code === 0) {
      best = Math.min(best, Math.abs(total - 2 * people));
      continue;
    }
    if (cuts[i].code !== code) i = j;
    while (i + 1 < j && 2 * (people - cuts[i + 1].people) >= total) i++;
    for (let q = i; q <= i + 1 && q < j; q++) best = Math.min(best, Math.abs(total - 2 * (people - cuts[q].people)));
  }
  return best < total ? best : -1;
}

const n = next(), m = next();
const w = [0], a = [], b = [];
for (let i = 0; i < n; i++) w.push(next());
for (let i = 0; i < m; i++) {
  a.push(next());
  b.push(next());
}
console.log(fairestSplit(n, w, a, b));
