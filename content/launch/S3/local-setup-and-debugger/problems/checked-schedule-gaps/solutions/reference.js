// Times are at most 2 * 10^9 in size, so every gap (at most 4 * 10^9) is far below 2^53:
// plain numbers are exact. A Float64Array sorts as numbers; a plain array's sort() with no
// compare function would sort them as text.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const t = Float64Array.from(data.slice(1, 1 + n)).sort();
let best = 0;
let a = 0;
let b = 0;
for (let i = 1; i < n; i++) {
  const g = t[i] - t[i - 1];
  if (g > best) {
    best = g;
    a = t[i - 1];
    b = t[i];
  }
}
process.stdout.write(`${best} ${a} ${b}\n`);
