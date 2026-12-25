const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function clamp(x, lo, hi) {
  return x < lo ? lo : x > hi ? hi : x;
}

// boxes[i] is [d, lo, hi]; queries[j] is [l, r, v] with l, r 1-based. Return one voltage per query.
function finalVoltage(boxes, queries) {
  const table = [boxes];
  for (let half = 1; 2 * half <= boxes.length; half *= 2) {
    const prev = table[table.length - 1];
    const row = [];
    for (let i = 0; i + half < prev.length; i++) {
      const [d1, lo1, hi1] = prev[i];
      const [d2, lo2, hi2] = prev[i + half];
      row.push([d1 + d2, clamp(lo1 + d2, lo2, hi2), clamp(hi1 + d2, lo2, hi2)]);
    }
    table.push(row);
  }
  return queries.map(([l, r, v]) => {
    let at = l - 1;
    let left = r - l + 1;
    while (left > 0) {
      const k = 31 - Math.clz32(left);
      const [d, lo, hi] = table[k][at];
      v = clamp(v + d, lo, hi);
      at += 1 << k;
      left -= 1 << k;
    }
    return v;
  });
}

const [n, q] = data;
const boxes = [];
for (let i = 0; i < n; i++) boxes.push(data.slice(2 + 3 * i, 5 + 3 * i));
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(2 + 3 * n + 3 * i, 5 + 3 * n + 3 * i));
console.log(finalVoltage(boxes, queries).join("\n"));
