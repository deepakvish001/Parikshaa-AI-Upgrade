const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a, b: cells [row, column, value]. Return the non-zero cells of C, sorted.
function multiply(r, m, c, a, b) {
  const bRows = new Map();
  for (const [k, j, w] of b) {
    if (!bRows.has(k)) bRows.set(k, []);
    bRows.get(k).push([j, w]);
  }
  const aRows = new Map();
  for (const [i, k, v] of a) {
    if (!aRows.has(i)) aRows.set(i, []);
    aRows.get(i).push([k, v]);
  }
  const result = [];
  for (const i of [...aRows.keys()].sort((x, y) => x - y)) {
    const acc = new Map();
    for (const [k, v] of aRows.get(i)) {
      for (const [j, w] of bRows.get(k) || []) acc.set(j, (acc.get(j) || 0) + v * w);
    }
    for (const j of [...acc.keys()].sort((x, y) => x - y)) {
      if (acc.get(j) !== 0) result.push([i, j, acc.get(j)]);
    }
  }
  return result;
}

const [r, m, c, p, q] = data;
const cells = [];
for (let t = 0; t < p + q; t++) cells.push(data.slice(5 + 3 * t, 8 + 3 * t));
const result = multiply(r, m, c, cells.slice(0, p), cells.slice(p));
console.log([result.length, ...result.map((x) => x.join(" "))].join("\n"));
