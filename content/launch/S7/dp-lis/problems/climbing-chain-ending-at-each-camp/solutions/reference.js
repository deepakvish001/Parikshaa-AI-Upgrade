const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// For each camp, the longest climb that ends there.
function climbLengths(n, h) {
  const best = new Array(n).fill(1);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < i; j++)
      if (h[j] < h[i] && best[j] + 1 > best[i]) best[i] = best[j] + 1;
  return best;
}

console.log(climbLengths(data[0], data.slice(1)).join(" "));
