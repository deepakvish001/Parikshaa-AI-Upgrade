const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// ops[j] = [kind, i, v]. Return the answers of the operations of kind 2.
function longMarch(cap, a, ops) {
  const n = a.length;
  let size = 1;
  while (size < n) size *= 2;
  const NEVER = 1e18;
  const s = new Array(2 * size).fill(0), c = new Array(2 * size).fill(cap), need = new Array(2 * size).fill(0);
  const leaf = (k, v) => {
    s[k] = v;
    c[k] = Math.min(cap, cap + v);
    need[k] = cap + v >= 0 ? Math.max(0, -v) : NEVER;
  };
  const pull = (k) => {
    const x = 2 * k, y = x + 1;
    s[k] = s[x] + s[y];
    c[k] = Math.min(c[x] + s[y], c[y]);
    need[k] = c[x] < need[y] ? NEVER : Math.max(need[x], need[y] - s[x]);
  };
  for (let i = 0; i < n; i++) leaf(size + i, a[i]);
  for (let k = size - 1; k > 0; k--) pull(k);
  const out = [];
  for (const [kind, i, v] of ops) {
    if (kind === 1) {
      leaf(size + i - 1, v);
      for (let k = (size + i - 1) >> 1; k > 0; k >>= 1) pull(k);
      continue;
    }
    let water = v, k = size + i - 1, answer = -1;
    for (;;) {
      if (water >= need[k]) {
        water = Math.min(water + s[k], c[k]);
        while (k & 1) k >>= 1;
        if (k === 0) break;
        k++;
        continue;
      }
      while (k < size) {
        k *= 2;
        if (water >= need[k]) {
          water = Math.min(water + s[k], c[k]);
          k++;
        }
      }
      answer = k - size + 1;
      break;
    }
    out.push(answer > n ? -1 : answer);
  }
  return out;
}

const [n, q, cap] = data;
const a = data.slice(3, 3 + n);
const ops = [];
for (let j = 0; j < q; j++) ops.push(data.slice(3 + n + 3 * j, 6 + n + 3 * j));
console.log(longMarch(cap, a, ops).join("\n"));
