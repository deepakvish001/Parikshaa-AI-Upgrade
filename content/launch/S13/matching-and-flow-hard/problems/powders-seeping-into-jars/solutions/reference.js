const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Jar i holds a[i] grams and has width t[i]; powder j has b[j] grams and fineness s[j].
function leastMinutes(a, t, b, s) {
  const add = (x, y) => x + y;
  const spare = a.reduce(add) - b.reduce(add);
  if (spare < 0) return -1;
  const jars = a.map((_, i) => i).sort((x, y) => a[y] * t[x] - a[x] * t[y]);
  const order = b.map((_, j) => j).sort((x, y) => b[x] * s[y] - b[y] * s[x]);
  let k = 1;
  let held = 0;
  let width = 0;
  let done = 0;
  let fine = s.reduce(add);
  let j = 0;
  for (const i of jars) {
    held += a[i];
    width += t[i];
    const need = held - spare;
    if (need <= 0) continue;
    while ((need - done) * s[order[j]] > fine * b[order[j]]) {
      done += b[order[j]];
      fine -= s[order[j]];
      j++;
    }
    // every product here is below 2^53, so the remainder is exact
    const part = fine * width;
    const rest = (need - done) % part;
    const least = (need - done - rest) / part + (rest > 0 ? 1 : 0);
    if (least > k) k = least;
  }
  return k;
}

const n = data[0];
const m = data[1];
const a = [];
const t = [];
const b = [];
const s = [];
for (let i = 0; i < n; i++) {
  a.push(data[2 + 2 * i]);
  t.push(data[3 + 2 * i]);
}
for (let j = 0; j < m; j++) {
  b.push(data[2 + 2 * n + 2 * j]);
  s.push(data[3 + 2 * n + 2 * j]);
}
console.log(String(leastMinutes(a, t, b, s)));
