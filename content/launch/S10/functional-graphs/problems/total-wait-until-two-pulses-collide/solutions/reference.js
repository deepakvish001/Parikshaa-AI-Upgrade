const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to[i] for i = 1..n. Return [pairs that collide, sum of their collision minutes].
// Both stay below 2^53, so ordinary numbers are exact.
function collisionSums(n, to) {
  const waiting = new Int32Array(n + 1);
  const height = new Int32Array(n + 1);
  const heavy = new Int32Array(n + 1);
  const children = Array.from({ length: n + 1 }, () => []);
  const order = [];
  for (let i = 1; i <= n; i++) waiting[to[i]]++;
  for (let i = 1; i <= n; i++) if (waiting[i] === 0) order.push(i);
  for (let head = 0; head < order.length; head++) {
    const v = order[head];
    const w = to[v];
    children[w].push(v);
    if (heavy[w] === 0 || height[v] + 1 > height[w]) {
      height[w] = height[v] + 1;
      heavy[w] = v;
    }
    if (--waiting[w] === 0) order.push(w);
  }
  const loopLen = new Int32Array(n + 1);
  const place = new Int32Array(n + 1);
  const base = new Int32Array(n + 1);
  const depth = new Int32Array(n + 1);
  const root = new Int32Array(n + 1);
  const outside = new Uint8Array(n + 1);
  const loopNodes = [];
  let classes = 0;
  for (let s = 1; s <= n; s++) {
    if (!waiting[s] || loopLen[s]) continue;
    const ring = [s];
    for (let x = to[s]; x !== s; x = to[x]) ring.push(x);
    ring.forEach((x, i) => {
      loopLen[x] = ring.length;
      place[x] = i;
      base[x] = classes;
      root[x] = x;
      loopNodes.push(x);
    });
    classes += ring.length;
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const v = order[i];
    outside[v] = 1;
    depth[v] = depth[to[v]] + 1;
    root[v] = root[to[v]];
  }
  const atDepth = Array.from({ length: n + 1 }, () => []);
  for (let v = 1; v <= n; v++) atDepth[depth[v]].push(v);
  const seen = new Int32Array(classes);
  let pairs = 0;
  let total = 0;
  for (const level of atDepth) {
    for (const v of level) {
      const r = root[v];
      const c = base[r] + ((((place[r] - depth[v]) % loopLen[r]) + loopLen[r]) % loopLen[r]);
      pairs += seen[c];
      total += depth[v] * seen[c];
      seen[c]++;
    }
  }
  const tin = new Int32Array(n + 1);
  const stack = [];
  for (const x of loopNodes) for (const c of children[x]) if (outside[c]) stack.push(c);
  let timer = 0;
  while (stack.length) {
    const v = stack.pop();
    tin[v] = timer++;
    for (const c of children[v]) if (c !== heavy[v]) stack.push(c);
    if (heavy[v]) stack.push(heavy[v]);
  }
  const count = new Int32Array(timer + 1);
  const same = new Float64Array(n + 1);
  for (const u of order) {
    const at = tin[u];
    count[at] = 1;
    for (const c of children[u]) {
      if (c === heavy[u]) continue;
      const other = tin[c];
      for (let i = 0; i <= height[c]; i++) {
        const a = count[at + 1 + i];
        const b = count[other + i];
        same[u] += a * b;
        count[at + 1 + i] = a + b;
      }
    }
    total -= same[u];
    same[to[u]] += same[u];
  }
  return [pairs, total];
}

const n = data[0];
console.log(collisionSums(n, [0, ...data.slice(1)]).join(" "));
