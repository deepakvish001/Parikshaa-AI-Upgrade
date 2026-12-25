const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corners[i] = [x, y], counter-clockwise. Return twice the area of the smallest room.
function bestSmallestRoom(corners) {
  const n = corners.length;
  const vx = new Float64Array(3 * n), vy = new Float64Array(3 * n), pre = new Float64Array(3 * n);
  const size = new Float64Array(2 * n);
  const end = new Int32Array(2 * n), queue = new Int32Array(2 * n);
  for (let i = 0; i < 3 * n; i++) {
    vx[i] = corners[i % n][0] - corners[0][0];
    vy[i] = corners[i % n][1] - corners[0][1];
  }
  for (let i = 0; i + 1 < 3 * n; i++) pre[i + 1] = pre[i] + vx[i] * vy[i + 1] - vy[i] * vx[i + 1];
  const total = pre[n];
  const possible = (need) => {
    let j = 0;
    for (let i = 0; i < 2 * n; i++) {
      if (j <= i) j = i + 1;
      let cap;
      while ((cap = pre[j] - pre[i] + vx[j] * vy[i] - vy[j] * vx[i]) < need) j++;
      end[i] = j;
      size[i] = cap;
    }
    let head = 0, tail = 0, k = 0;
    for (let i = 0; i < n; i++) {
      while (k < 2 * n && end[k] <= i + n) {
        while (tail > head && size[queue[tail - 1]] >= size[k]) tail--;
        queue[tail++] = k++;
      }
      while (tail > head && queue[head] < end[i]) head++;
      if (tail > head && size[i] + size[queue[head]] <= total - need) return true;
    }
    return false;
  };
  let low = 1, high = Math.floor(total / 3);
  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2);
    if (possible(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

const n = data[0];
const corners = [];
for (let i = 0; i < n; i++) corners.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(String(bestSmallestRoom(corners)));
