const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is +w or -w. Return the largest sum that the moves can reach.
function bestReading(n, k, m, a) {
  let g = k, h = m;
  while (h) [g, h] = [h, g % h];
  let total = 0, keep = 0, turn = 0;
  for (let r = 0; r < g; r++) {
    let negatives = 0;
    let small = Math.abs(a[r]);
    for (let i = r; i < n; i += g) {
      total += Math.abs(a[i]);
      small = Math.min(small, Math.abs(a[i]));
      if (a[i] < 0) negatives++;
    }
    if (negatives % 2 === 1) keep += 2 * small;
    else turn += 2 * small;
  }
  return total - Math.min(keep, turn);
}

console.log(String(bestReading(data[0], data[1], data[2], data.slice(3))));
