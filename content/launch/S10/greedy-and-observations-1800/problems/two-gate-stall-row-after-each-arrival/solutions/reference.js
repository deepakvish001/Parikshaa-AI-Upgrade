const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Stalls are indexed from 0 in order of arrival. Return the n smallest totals.
function rowCosts(w, a, b) {
  const n = w.length;
  const keys = w.map((x, i) => (a[i] - b[i]) / x);
  const place = new Map();
  for (const key of [...new Set(keys)].sort((x, y) => y - x)) place.set(key, place.size + 1);
  const size = place.size;
  const wide = new Array(size + 1).fill(0);
  const left = new Array(size + 1).fill(0);
  const right = new Array(size + 1).fill(0);
  const result = [];
  let allW = 0;
  let allA = 0;
  let cost = 0;
  for (let i = 0; i < n; i++) {
    const at = place.get(keys[i]);
    let aheadW = 0;
    let aheadA = 0;
    let aheadB = 0;
    for (let k = at; k > 0; k -= k & -k) {
      aheadW += wide[k];
      aheadA += left[k];
      aheadB += right[k];
    }
    cost += a[i] * aheadW + w[i] * aheadB + b[i] * (allW - aheadW) + w[i] * (allA - aheadA);
    result.push(cost);
    for (let k = at; k <= size; k += k & -k) {
      wide[k] += w[i];
      left[k] += a[i];
      right[k] += b[i];
    }
    allW += w[i];
    allA += a[i];
  }
  return result;
}

const n = data[0];
const w = [];
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  w.push(data[1 + 3 * i]);
  a.push(data[2 + 3 * i]);
  b.push(data[3 + 3 * i]);
}
console.log(rowCosts(w, a, b).join("\n"));
