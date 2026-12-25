const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const turnOf = (ax, ay, bx, by, px, py) => (bx - ax) * (py - ay) - (by - ay) * (px - ax);

// 1 strictly inside, 0 on the wall, -1 outside
function sideOf(x, y, px, py) {
  const s = x.length;
  const first = turnOf(x[0], y[0], x[1], y[1], px, py), last = turnOf(x[0], y[0], x[s - 1], y[s - 1], px, py);
  if (first < 0 || last > 0) return -1;
  let low = 1, high = s - 2;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (turnOf(x[0], y[0], x[mid], y[mid], px, py) >= 0) low = mid;
    else high = mid - 1;
  }
  const turn = turnOf(x[low], y[low], x[low + 1], y[low + 1], px, py);
  if (turn <= 0) return turn === 0 ? 0 : -1;
  if ((low === 1 && first === 0) || (low === s - 2 && last === 0)) return 0;
  return 1;
}

// Wall i has sizes[i] corners, listed one wall after another in x and y. Return one answer per place.
function wallsAround(sizes, x, y, px, py) {
  const walls = [];
  let start = 0;
  for (const s of sizes) {
    const xs = x.slice(start, start + s), ys = y.slice(start, start + s);
    start += s;
    let area = 0;
    for (let i = 0; i < s; i++) {
      const j = (i + s - 1) % s;
      area += (xs[j] - xs[0]) * (ys[i] - ys[0]) - (ys[j] - ys[0]) * (xs[i] - xs[0]);
    }
    if (area < 0) {
      xs.reverse();
      ys.reverse();
    }
    walls.push([Math.abs(area), xs, ys]);
  }
  walls.sort((a, b) => b[0] - a[0]);
  return px.map((a, j) => {
    const side = (w) => sideOf(walls[w][1], walls[w][2], a, py[j]);
    let low = 0, high = walls.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (side(mid) === 1) low = mid + 1;
      else high = mid;
    }
    return low < walls.length && side(low) === 0 ? -1 : low;
  });
}

let at = 0;
const sizes = [], x = [], y = [], px = [], py = [];
for (let m = data[at++]; m > 0; m--) {
  const s = data[at++];
  sizes.push(s);
  for (let k = 0; k < s; k++) {
    x.push(data[at++]);
    y.push(data[at++]);
  }
}
for (let q = data[at++]; q > 0; q--) {
  px.push(data[at++]);
  py.push(data[at++]);
}
console.log(wallsAround(sizes, x, y, px, py).join(" "));
