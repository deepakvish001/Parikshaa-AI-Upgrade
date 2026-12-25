const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries[i] = [1, i, x] or [2, l, t], 1-based. Return the answers of kind 2.
function tripStarts(n, cap, w, queries) {
  let size = 1;
  while (size < n) size *= 2;
  const W = cap + 1;
  // table[p * W + e] = 16 * new trips + exit load
  const table = new Int32Array(2 * size * W);
  for (let i = 0; i < table.length; i++) table[i] = i % W;
  const leaf = (p, x) => {
    for (let e = 0; e <= cap; e++) table[p * W + e] = e + x <= cap ? e + x : 16 + x;
  };
  const pull = (p) => {
    for (let e = 0; e <= cap; e++) {
      const v = table[2 * p * W + e];
      table[p * W + e] = table[(2 * p + 1) * W + (v & 15)] + (v & ~15);
    }
  };
  for (let i = 0; i < n; i++) leaf(size + i, w[i]);
  for (let p = size - 1; p > 0; p--) pull(p);
  const out = [];
  for (const [kind, a, b] of queries) {
    let p = size + a - 1;
    if (kind === 1) {
      leaf(p, b);
      for (p >>= 1; p > 0; p >>= 1) pull(p);
      continue;
    }
    let need = b - 1;
    if (need === 0) {
      out.push(a);
      continue;
    }
    let load = 0, answer = -1;
    while (true) {
      while (p % 2 === 0) p >>= 1;
      const v = table[p * W + load];
      if (v >> 4 >= need) {
        while (p < size) {
          p *= 2;
          const u = table[p * W + load];
          if (u >> 4 < need) {
            need -= u >> 4;
            load = u & 15;
            p++;
          }
        }
        answer = p - size + 1;
        break;
      }
      need -= v >> 4;
      load = v & 15;
      p++;
      if ((p & (p - 1)) === 0) break;
    }
    out.push(answer);
  }
  return out;
}

const [n, cap, q] = data;
const w = data.slice(3, 3 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(3 + n + 3 * i, 6 + n + 3 * i));
console.log(tripStarts(n, cap, w, queries).join("\n"));
