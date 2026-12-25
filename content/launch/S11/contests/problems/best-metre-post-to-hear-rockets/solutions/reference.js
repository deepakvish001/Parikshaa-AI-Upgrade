const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [most rockets heard, smallest post that hears that many].
function bestPost(n, R, x, y) {
  const lows = [], highs = [];
  for (let i = 0; i < n; i++) {
    const rest = R * R - y[i] * y[i];
    if (rest < 0) continue;
    let w = Math.floor(Math.sqrt(rest));
    while (w * w > rest) w--;
    while ((w + 1) * (w + 1) <= rest) w++;
    lows.push(x[i] - w);
    highs.push(x[i] + w);
  }
  const left = Float64Array.from(lows).sort(), right = Float64Array.from(highs).sort();
  let best = 0, post = 0, gone = 0;
  for (let k = 0; k < left.length; k++) {
    while (right[gone] < left[k]) gone++;
    const heard = k + 1 - gone;
    if (heard > best) {
      best = heard;
      post = left[k];
    }
  }
  return [best, post];
}

const n = data[0];
const x = [], y = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 2 * i]);
  y.push(data[3 + 2 * i]);
}
console.log(bestPost(n, data[1], x, y).join(" "));
