// Each batch: here first, then the current direction nearest first, then the other way.
// The distance stays below 2^53 (at most 8 * 10^13), so a Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let p = 0;
let pos = data[p++];
const b = data[p++];
let direction = 1;
let dist = 0;
const stops = [];
for (let i = 0; i < b; i++) {
  const k = data[p++];
  const levels = Array.from(new Set(data.slice(p, p + k))).sort((x, y) => x - y);
  p += k;
  const here = levels.filter((v) => v === pos);
  const above = levels.filter((v) => v > pos);
  const below = levels.filter((v) => v < pos).reverse();
  const order = here.concat(direction === 1 ? above.concat(below) : below.concat(above));
  for (const v of order) {
    if ((v - pos) * direction < 0) direction = -direction;
    dist += Math.abs(v - pos);
    pos = v;
    stops.push(v);
  }
}
process.stdout.write(dist + "\n" + stops.join(" ") + "\n");
