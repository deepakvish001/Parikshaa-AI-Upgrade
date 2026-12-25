const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countSpots(W, H, a, b, taps) {
  const k = taps.length;
  const boxes = new Array(1 << k);
  const size = new Int32Array(1 << k);
  boxes[0] = [1, W - a + 1, 1, H - b + 1];
  let total = 0;
  for (let mask = 1; mask < 1 << k; mask++) {
    const [x, y] = taps[31 - Math.clz32(mask & -mask)];
    const rest = mask & (mask - 1);
    const from = boxes[rest];
    const box = [Math.max(from[0], x - a + 1), Math.min(from[1], x), Math.max(from[2], y - b + 1), Math.min(from[3], y)];
    boxes[mask] = box;
    size[mask] = size[rest] + 1;
    const area = Math.max(0, box[1] - box[0] + 1) * Math.max(0, box[3] - box[2] + 1);
    const weight = size[mask] % 2 === 0 ? size[mask] - 1 : 1 - size[mask];
    total += weight * area;
  }
  return total;
}

const [W, H, a, b, k] = data;
const taps = [];
for (let i = 0; i < k; i++) taps.push([data[5 + 2 * i], data[6 + 2 * i]]);
console.log(String(countSpots(W, H, a, b, taps)));
