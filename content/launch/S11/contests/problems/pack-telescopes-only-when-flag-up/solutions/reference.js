const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Telescopes are 1..n. Return the packing order, or an empty array.
function packOrder(n, s, u, v) {
  const near = Array.from({ length: n + 1 }, () => []);
  const after = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n; i++) {
    near[u[i]].push(v[i]);
    near[v[i]].push(u[i]);
  }
  const want = new Int32Array(n + 1), left = new Int32Array(n + 1);
  const gone = new Uint8Array(n + 1), wait = new Int32Array(n + 1);
  const leaves = [];
  for (let i = 1; i <= n; i++) {
    want[i] = 1 - s[i - 1];
    left[i] = near[i].length;
    if (left[i] === 1) leaves.push(i);
  }
  const before = (a, b) => {
    after[a].push(b);
    wait[b]++;
  };
  for (let q = 0; q < leaves.length; q++) {
    const a = leaves[q];
    gone[a] = 1;
    for (const b of near[a]) {
      if (gone[b]) continue;
      if (want[a]) before(b, a);
      else {
        before(a, b);
        want[b] ^= 1;
      }
      if (--left[b] === 1) leaves.push(b);
    }
  }
  let start = 1;
  while (gone[start]) start++;
  const loop = [start];
  for (let last = 0, here = start; ; ) {
    const step = near[here].find((b) => !gone[b] && b !== last);
    if (step === start) break;
    loop.push(step);
    last = here;
    here = step;
  }
  if (loop.every((a) => want[a])) return [];
  let forward = 0;
  const turns = loop.map((a) => (forward ^= want[a] ^ 1));
  if (forward) return [];
  loop.forEach((a, k) => {
    const b = loop[(k + 1) % loop.length];
    if (turns[k]) before(a, b);
    else before(b, a);
  });
  const ready = [], order = [];
  for (let i = 1; i <= n; i++) if (!wait[i]) ready.push(i);
  while (ready.length) {
    const a = ready.pop();
    order.push(a);
    for (const b of after[a]) if (--wait[b] === 0) ready.push(b);
  }
  return order;
}

const n = data[0];
const u = [], v = [];
for (let i = 0; i < n; i++) {
  u.push(data[n + 1 + 2 * i]);
  v.push(data[n + 2 + 2 * i]);
}
const order = packOrder(n, data.slice(1, n + 1), u, v);
console.log(order.length ? order.join(" ") : "-1");
