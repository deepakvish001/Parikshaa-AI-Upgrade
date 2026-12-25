const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function areaOf(group) {
  const big = (v) => BigInt(v);
  const width = big(Math.min(...group.map((r) => r[2]))) - big(Math.max(...group.map((r) => r[0])));
  const height = big(Math.min(...group.map((r) => r[3]))) - big(Math.max(...group.map((r) => r[1])));
  return width > 0n && height > 0n ? width * height : 0n;
}

// Each rectangle is [x1, y1, x2, y2]. Return the visible mat area.
function visibleArea(a, b, table) {
  return areaOf([a]) + areaOf([b]) - areaOf([a, b]) - areaOf([a, table]) - areaOf([b, table]) + areaOf([a, b, table]);
}

const out = [];
for (let c = 0; c < data[0]; c++) {
  const r = [0, 1, 2].map((i) => data.slice(1 + 12 * c + 4 * i, 5 + 12 * c + 4 * i));
  out.push(String(visibleArea(r[0], r[1], r[2])));
}
console.log(out.join("\n"));
