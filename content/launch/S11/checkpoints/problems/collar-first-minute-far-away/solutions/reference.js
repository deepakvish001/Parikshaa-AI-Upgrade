const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the first minute with |x| + |y| >= d, or -1.
function firstFarMinute(d, s) {
  const n = s.length;
  let x = 0, y = 0;
  const xs = new Int32Array(n), ys = new Int32Array(n);
  for (let j = 0; j < n; j++) {
    const c = s[j];
    if (c === "E") x++;
    else if (c === "W") x--;
    else if (c === "N") y++;
    else y--;
    if (Math.abs(x) + Math.abs(y) >= d) return j + 1;
    xs[j] = x;
    ys[j] = y;
  }
  if (x === 0 && y === 0) return -1;
  let day = 2 * d + 1, best = -1;
  for (let j = 1; j <= n; j++) {
    const px = xs[j - 1], py = ys[j - 1];
    const far = (k) => Math.abs(px + k * x) + Math.abs(py + k * y) >= d;
    if (far(day - 1)) {
      let low = 1, high = day - 1;
      while (low < high) {
        const mid = Math.floor((low + high) / 2);
        if (far(mid)) high = mid;
        else low = mid + 1;
      }
      day = low;
      best = low * n + j;
    }
  }
  return best;
}

console.log(String(firstFarMinute(Number(data[0]), data[1])));
