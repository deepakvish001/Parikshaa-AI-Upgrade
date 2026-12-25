const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of lattice points with x + y even on the segment.
function dotsUnder(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  let a = Math.abs(dx);
  let b = Math.abs(dy);
  while (b) {
    const r = a % b;
    a = b;
    b = r;
  }
  const g = a;
  const first = Math.abs(x1 + y1) % 2;
  if (g === 0) return 1 - first;
  if ((dx / g + dy / g) % 2 === 0) return first ? 0 : g + 1;
  return first ? Math.floor((g + 1) / 2) : Math.floor(g / 2) + 1;
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  out.push(dotsUnder(data[1 + 4 * i], data[2 + 4 * i], data[3 + 4 * i], data[4 + 4 * i]));
}
console.log(out.join("\n"));
