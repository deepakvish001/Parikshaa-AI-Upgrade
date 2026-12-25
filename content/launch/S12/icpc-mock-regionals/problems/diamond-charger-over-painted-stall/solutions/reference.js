const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// All arguments are BigInt. Return twice the shared area as a BigInt.
function sharedArea(cx, cy, r, x1, y1, x2, y2) {
  let total = 0n;
  for (const [x, sx] of [[x1, -1n], [x2, 1n]]) {
    for (const [y, sy] of [[y1, -1n], [y2, 1n]]) {
      const dx = x - cx;
      const dy = y - cy;
      let a = dx < 0n ? -dx : dx;
      let b = dy < 0n ? -dy : dy;
      if (a > r) a = r;
      if (b > r) b = r;
      const over = a + b > r ? a + b - r : 0n;
      const part = 2n * a * b - over * over;
      total += sx * sy * (dx >= 0n ? 1n : -1n) * (dy >= 0n ? 1n : -1n) * part;
    }
  }
  return total;
}

const out = [];
for (let c = 0; c < Number(data[0]); c++) {
  const v = data.slice(1 + 7 * c, 8 + 7 * c).map(BigInt);
  out.push(String(sharedArea(...v)));
}
console.log(out.join("\n"));
