const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest time.
function spreadTime(pos, speed, gap) {
  let slow = 1000;
  for (const v of speed) slow = Math.min(slow, v);
  let low = 0, high = (pos.length * gap + pos[pos.length - 1] - pos[0]) / slow + 1;
  for (let it = 0; it < 70; it++) {
    const mid = (low + high) / 2;
    let last = -1e18, ok = true;
    for (let i = 0; i < pos.length && ok; i++) {
      const move = speed[i] * mid;
      last = Math.max(last + gap, pos[i] - move);
      if (last > pos[i] + move) ok = false;
    }
    if (ok) high = mid;
    else low = mid;
  }
  return low > 0 ? high : 0;
}

const [n, gap] = data;
console.log(spreadTime(data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), gap).toFixed(9));
