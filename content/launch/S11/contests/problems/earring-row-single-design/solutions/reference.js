const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// design[0..n-1]; queries[i] = [l, r], positions from 1. Return q answers.
function lonelyDesigns(n, design, q, queries) {
  const tag = new Map();
  const name = new Map();
  const high = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  const key = (a, b) => (a >>> 0) * 2097152 + (b >>> 11);
  for (let i = 0; i < n; i++) {
    let t = tag.get(design[i]);
    if (t === undefined) {
      t = [(Math.random() * 4294967296) | 0, (Math.random() * 4294967296) & -2048];
      tag.set(design[i], t);
      name.set(key(t[0], t[1]), design[i]);
    }
    high[i + 1] = high[i] ^ t[0];
    low[i + 1] = low[i] ^ t[1];
  }
  return queries.map(([l, r]) => {
    const a = high[r] ^ high[l - 1];
    const b = low[r] ^ low[l - 1];
    if (a === 0 && b === 0) return 0;
    const found = name.get(key(a, b));
    return found === undefined ? -1 : found;
  });
}

const [n, q] = data;
const design = data.slice(2, 2 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(lonelyDesigns(n, design, q, queries).join("\n"));
