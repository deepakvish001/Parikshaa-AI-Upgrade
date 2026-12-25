const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// queries[i] is [l, r], 1-indexed. Return one length for each.
function mirrorStarts(s, queries) {
  const n = s.length, size = 2 * n + 1;
  const t = "#" + s.split("").join("#") + "#";
  const d = new Int32Array(size);
  let center = 0, right = 0;
  for (let c = 0; c < size; c++) {
    let r = c < right ? Math.min(right - c, d[2 * center - c]) : 0;
    while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] === t[c + r + 1]) r++;
    d[c] = r;
    if (c + r > right) { center = c; right = c + r; }
  }
  let base = 1;
  while (base < size) base *= 2;
  const low = new Int32Array(2 * base).fill(1e9);
  for (let c = 0; c < size; c++) low[base + c] = c - d[c];
  for (let i = base - 1; i > 0; i--) low[i] = Math.min(low[2 * i], low[2 * i + 1]);
  return queries.map(([left, end]) => {
    const start = 2 * (left - 1);
    let i = base + left - 1 + end;
    while (low[i] > start) {
      while (!(i & 1)) i >>= 1;
      i--;
    }
    while (i < base) {
      i = 2 * i + 1;
      if (low[i] > start) i--;
    }
    return i - base - start;
  });
}

const q = Number(data[1]);
const queries = [];
for (let i = 0; i < q; i++) queries.push([Number(data[2 + 2 * i]), Number(data[3 + 2 * i])]);
console.log(mirrorStarts(data[0], queries).join("\n"));
