const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// need[i] and food[i] belong to village i (0-based). Return [parcels, stamina].
function bestRound(cap, start, need, food) {
  const n = need.length;
  const best = new Float64Array(1 << n).fill(-1);
  best[0] = start;
  let count = 0;
  let left = start;
  for (let mask = 0; mask < 1 << n; mask++) {
    const now = best[mask];
    if (now < 0) continue;
    let done = 0;
    for (let x = mask; x; x &= x - 1) done++;
    if (done > count || (done === count && now > left)) {
      count = done;
      left = now;
    }
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1 || now < need[i]) continue;
      const after = Math.min(cap, now - need[i] + food[i]);
      if (after > best[mask | (1 << i)]) best[mask | (1 << i)] = after;
    }
  }
  return [count, left];
}

const [n, cap, start] = data;
const need = [];
const food = [];
for (let i = 0; i < n; i++) {
  need.push(data[3 + 2 * i]);
  food.push(data[4 + 2 * i]);
}
console.log(bestRound(cap, start, need, food).join(" "));
