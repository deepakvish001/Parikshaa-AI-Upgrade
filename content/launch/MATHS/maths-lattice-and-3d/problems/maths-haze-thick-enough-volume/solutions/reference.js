const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// boxes[i] = [x1, y1, z1, x2, y2, z2]. Return the volume inside at least k boxes, as a BigInt.
function thickVolume(boxes, k) {
  const cuts = (i, j) => [...new Set(boxes.flatMap((b) => [b[i], b[j]]))].sort((a, b) => a - b);
  const xs = cuts(0, 3), zs = cuts(2, 5);
  const ends = [];
  for (const b of boxes) ends.push([b[1], 1, b], [b[4], -1, b]);
  ends.sort((a, b) => a[0] - b[0]);
  let total = 0n;
  for (let m = 0; m + 1 < zs.length; m++) {
    const slab = [];
    for (const [y, step, b] of ends) {
      if (b[2] <= zs[m] && zs[m + 1] <= b[5]) slab.push([y, step, b[0], b[3]]);
    }
    let area = 0;
    for (let j = 0; j + 1 < xs.length; j++) {
      let open = 0, last = 0, length = 0;
      for (const [y, step, left, right] of slab) {
        if (left <= xs[j] && xs[j + 1] <= right) {
          if (open >= k) length += y - last;
          open += step;
          last = y;
        }
      }
      area += length * (xs[j + 1] - xs[j]);
    }
    total += BigInt(area) * BigInt(zs[m + 1] - zs[m]);
  }
  return total;
}

const [n, k] = data;
const boxes = [];
for (let i = 0; i < n; i++) boxes.push(data.slice(2 + 6 * i, 8 + 6 * i));
console.log(String(thickVolume(boxes, k)));
