const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// low[i], high[i] is the allowed range of aircraft i, in order.
function leastMovement(low, high) {
  let bottom = low[0], top = high[0], power = 0;
  for (let i = 0; i < low.length; i++) {
    const l = low[i], r = high[i];
    if (l > top) {
      power += l - top;
      bottom = top = l;
    } else if (r < bottom) {
      power += bottom - r;
      bottom = top = r;
    } else {
      bottom = Math.max(bottom, l);
      top = Math.min(top, r);
    }
  }
  return power;
}

const n = data[0];
const low = [], high = [];
for (let i = 0; i < n; i++) {
  low.push(data[2 * i + 1]);
  high.push(data[2 * i + 2]);
}
console.log(String(leastMovement(low, high)));
