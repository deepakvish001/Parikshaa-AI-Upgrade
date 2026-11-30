const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const [x1, y1, x2, y2, x3, y3, x4, y4] = data.slice(0, 8).map(Number);
const w = Math.min(x2, x4) - Math.max(x1, x3);   // at most 2 x 10^9: a Number holds it exactly
const h = Math.min(y2, y4) - Math.max(y1, y3);
const area = (w > 0 && h > 0) ? BigInt(w) * BigInt(h) : 0n;   // up to 4 x 10^18: BigInt
console.log(area.toString());
