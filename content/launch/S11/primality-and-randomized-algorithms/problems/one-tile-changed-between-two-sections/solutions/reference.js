const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries[k] = [a, b, len]. Return one pair for every query.
function changedTiles(colour, queries) {
  const TOP = 100000;
  const weight = new Float64Array(TOP + 1);
  for (let c = 0; c <= TOP; c++) weight[c] = Math.floor(Math.random() * 4294967296);
  const n = colour.length;
  const one = new Float64Array(n + 1), two = new Float64Array(n + 1), mix = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    const c = colour[i];
    one[i + 1] = one[i] + c;
    two[i + 1] = two[i] + c * c;
    mix[i + 1] = mix[i] + weight[c];
  }
  return queries.map(([a, b, len]) => {
    const i = a - 1, j = b - 1;
    const diff = mix[i + len] - mix[i] - (mix[j + len] - mix[j]);
    const d1 = one[i + len] - one[i] - (one[j + len] - one[j]);
    const d2 = two[i + len] - two[i] - (two[j + len] - two[j]);
    if (diff === 0) return [0, 0];
    if (d1 !== 0 && d2 % d1 === 0) {
      const total = d2 / d1;
      const x = (total + d1) / 2, y = (total - d1) / 2;
      if (Number.isInteger(x) && x >= 1 && x <= TOP && y >= 1 && y <= TOP && diff === weight[x] - weight[y]) return [x, y];
    }
    return [-1, -1];
  });
}

const n = data[0], q = data[1];
const colour = data.slice(2, 2 + n);
const queries = [];
for (let k = 0, at = 2 + n; k < q; k++, at += 3) queries.push([data[at], data[at + 1], data[at + 2]]);
console.log(changedTiles(colour, queries).map((p) => p.join(" ")).join("\n"));
