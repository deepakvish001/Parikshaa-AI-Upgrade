const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i] is the count for pole i+1. Return the bundles [u, v, t], or null.
function hangStrings(n, d) {
  let total = 0;
  let biggest = 0;
  for (const x of d) {
    total += x;
    biggest = Math.max(biggest, x);
  }
  if (total % 2 || 2 * biggest > total) return null;
  let half = total / 2;
  let size = 1;
  while (size < n) size *= 2;
  const tree = new Int32Array(2 * size);
  const put = (i, value) => {
    let x = size + i;
    tree[x] = value;
    for (x >>= 1; x; x >>= 1) tree[x] = Math.max(tree[2 * x], tree[2 * x + 1]);
  };
  for (let i = 0; i < n; i++) put(i, d[i]);
  const need = d.slice();
  const ring = [];
  for (let i = n - 1; i >= 0; i--) if (d[i]) ring.push(i);
  const out = [];
  while (ring.length && tree[1] < half) {
    const u = ring.pop();
    const v = ring.pop();
    put(u, 0);
    put(v, 0);
    const t = Math.min(need[u], need[v], half - tree[1]);
    out.push([u + 1, v + 1, t]);
    half -= t;
    for (const i of [v, u]) {
      need[i] -= t;
      put(i, need[i]);
      if (need[i]) ring.push(i);
    }
  }
  if (ring.length) {
    let big = 1;
    while (big < size) big = tree[2 * big] === tree[1] ? 2 * big : 2 * big + 1;
    big -= size;
    while (ring.length) {
      const i = ring.pop();
      if (i !== big) out.push([big + 1, i + 1, need[i]]);
    }
  }
  return out;
}

const n = data[0];
const out = hangStrings(n, data.slice(1));
if (out === null) console.log("NO");
else console.log(["YES", out.length, ...out.map((b) => b.join(" "))].join("\n"));
