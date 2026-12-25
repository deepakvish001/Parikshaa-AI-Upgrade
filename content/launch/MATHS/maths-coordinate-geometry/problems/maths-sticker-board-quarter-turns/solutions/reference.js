const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const key = (dx, dy) => (dx + 4000000) * 10000000 + (dy + 4000000);

// stickers is a list of [x, y]. Return how many to add.
function stickersNeeded(cx, cy, stickers) {
  const filled = new Set(stickers.map(([x, y]) => key(x - cx, y - cy)));
  for (const [x, y] of stickers) {
    let dx = x - cx, dy = y - cy;
    for (let turn = 0; turn < 3; turn++) {
      [dx, dy] = [-dy, dx];
      filled.add(key(dx, dy));
    }
  }
  return filled.size - stickers.length;
}

const [n, cx, cy] = data;
const stickers = [];
for (let i = 0; i < n; i++) stickers.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(stickersNeeded(cx, cy, stickers));
