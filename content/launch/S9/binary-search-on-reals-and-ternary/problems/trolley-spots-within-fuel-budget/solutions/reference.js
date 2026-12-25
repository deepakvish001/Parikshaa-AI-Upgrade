const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const data = words.map(Number);

// Return the length of the affordable positions, or -1.
function goodStretch(pos, reach, rate, budget) {
  let slope = 0;
  for (const r of rate) slope += r;
  const cost = (x) => {
    let total = 0;
    for (let i = 0; i < pos.length; i++) {
      const far = Math.abs(x - pos[i]) - reach[i];
      if (far > 0) total += rate[i] * far;
    }
    return total;
  };
  const edge = 2000000;
  let low = -edge, high = edge;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (cost(mid + 1) >= cost(mid)) high = mid;
    else low = mid + 1;
  }
  const best = low;
  if (cost(best) > budget) return -1;
  const end = (side) => {
    const far = side * edge;
    const f = cost(far);
    if (f <= budget) return far + (side * (budget - f)) / slope;
    let inside = best, outside = far;
    while (Math.abs(outside - inside) > 1) {
      const mid = Math.floor((inside + outside) / 2);
      if (cost(mid) <= budget) inside = mid;
      else outside = mid;
    }
    const a = cost(inside), b = cost(outside);
    return inside + (side * (budget - a)) / (b - a);
  };
  return end(1) - end(-1);
}

const n = data[0];
const pos = [], reach = [], rate = [];
for (let i = 0; i < n; i++) {
  pos.push(data[2 + 3 * i]);
  reach.push(data[3 + 3 * i]);
  rate.push(data[4 + 3 * i]);
}
const answer = goodStretch(pos, reach, rate, data[1]);
console.log(answer === -1 ? "-1" : answer.toFixed(9));
