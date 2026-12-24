const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestGrowth(n, d, h) {
  const len = new Array(n).fill(1);
  let best = 1;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < i; j++) {
      const rise = h[i] - h[j];
      if (rise > 0 && rise <= d && len[j] + 1 > len[i]) len[i] = len[j] + 1;
    }
    if (len[i] > best) best = len[i];
  }
  return best;
}

console.log(longestGrowth(data[0], data[1], data.slice(2)));
