const data = require("fs").readFileSync(0, "utf8").trim();

function fewestPeeled(s) {
  const n = s.length;
  const cost = new Int32Array(n);
  for (let i = n - 2; i >= 0; i--) {
    let inside = 0;
    let left = 0;
    for (let j = i + 1; j < n; j++) {
      const below = cost[j];
      if (s[j] === s[i]) left = inside;
      else left = Math.min(below, left) + 1;
      cost[j] = left;
      inside = below;
    }
  }
  return cost[n - 1];
}

console.log(fewestPeeled(data));
