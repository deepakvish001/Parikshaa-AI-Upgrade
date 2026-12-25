const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// first index in list whose value is at least x
function firstAtLeast(list, x) {
  let from = 0;
  let end = list.length;
  while (from < end) {
    const mid = (from + end) >> 1;
    if (list[mid] < x) from = mid + 1;
    else end = mid;
  }
  return from;
}

// to[i] for i = 1..n; question j is (vs[j], ks[j]). ks are BigInt, as k reaches 10^18.
function countPulses(n, to, vs, ks) {
  const waiting = new Int32Array(n + 1);
  const order = [];
  for (let i = 1; i <= n; i++) waiting[to[i]]++;
  for (let i = 1; i <= n; i++) if (waiting[i] === 0) order.push(i);
  for (let head = 0; head < order.length; head++) {
    const w = to[order[head]];
    if (--waiting[w] === 0) order.push(w);
  }
  const loopLen = new Int32Array(n + 1);
  const place = new Int32Array(n + 1);
  const base = new Int32Array(n + 1);
  const depth = new Int32Array(n + 1);
  const root = new Int32Array(n + 1);
  const sub = new Int32Array(n + 1).fill(1);
  const tin = new Int32Array(n + 1);
  const stack = [];
  const group = [];
  for (let s = 1; s <= n; s++) {
    if (!waiting[s] || loopLen[s]) continue;
    const ring = [s];
    for (let x = to[s]; x !== s; x = to[x]) ring.push(x);
    ring.forEach((x, i) => {
      loopLen[x] = ring.length;
      place[x] = i;
      base[x] = group.length;
      root[x] = x;
      stack.push(x);
    });
    for (let i = 0; i < ring.length; i++) group.push([]);
  }
  const children = Array.from({ length: n + 1 }, () => []);
  for (const v of order) {
    sub[to[v]] += sub[v];
    children[to[v]].push(v);
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const v = order[i];
    depth[v] = depth[to[v]] + 1;
    root[v] = root[to[v]];
  }
  const atDepth = Array.from({ length: n + 1 }, () => []);
  const byDepth = Array.from({ length: n + 1 }, () => []);
  let timer = 0;
  while (stack.length) {
    const v = stack.pop();
    tin[v] = timer;
    atDepth[depth[v]].push(timer++);
    byDepth[depth[v]].push(v);
    for (const c of children[v]) stack.push(c);
  }
  for (let d = 0; d <= n; d++) {
    for (const v of byDepth[d]) {
      const r = root[v];
      const len = loopLen[r];
      group[base[r] + ((((place[r] - d) % len) + len) % len)].push(d);
    }
  }
  return vs.map((v, j) => {
    const k = ks[j];
    if (loopLen[v]) {
      const len = loopLen[v];
      const phase = (place[v] - Number(k % BigInt(len)) + len) % len;
      const small = k > BigInt(n) ? n : Number(k);
      return firstAtLeast(group[base[v] + phase], small + 1);
    }
    if (k >= BigInt(n - depth[v])) return 0;
    const level = atDepth[depth[v] + Number(k)];
    return firstAtLeast(level, tin[v] + sub[v]) - firstAtLeast(level, tin[v]);
  });
}

const n = Number(data[0]);
const q = Number(data[1]);
const to = [0, ...data.slice(2, n + 2).map(Number)];
const vs = [];
const ks = [];
for (let j = 0; j < q; j++) {
  vs.push(Number(data[n + 2 + 2 * j]));
  ks.push(BigInt(data[n + 3 + 2 * j]));
}
console.log(countPulses(n, to, vs, ks).join("\n"));
