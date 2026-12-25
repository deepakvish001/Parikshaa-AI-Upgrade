const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest number of boxes.
function mostBoxes(d, w) {
  const n = w.length;
  const left = new Array(n + 1).fill(0);
  const right = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    left[i + 1] = left[i] + w[i];
    right[i + 1] = right[i] + w[n - 1 - i];
  }
  let best = 0, j = 0;
  for (let i = 0; i <= n; i++) {
    while (j < n && right[j + 1] <= left[i] + d) j++;
    const take = Math.min(j, n - i);
    if (right[take] >= left[i] - d) best = Math.max(best, i + take);
  }
  return best;
}

console.log(String(mostBoxes(data[1], data.slice(2))));
