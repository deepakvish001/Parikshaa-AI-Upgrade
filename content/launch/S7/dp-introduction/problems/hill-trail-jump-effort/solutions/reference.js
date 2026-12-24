const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastEffort(k, h) {
  const effort = new Array(h.length).fill(0);
  for (let i = 1; i < h.length; i++) {
    let best = Infinity;
    for (let j = i - 1; j >= 0 && j >= i - k; j--) best = Math.min(best, effort[j] + Math.abs(h[i] - h[j]));
    effort[i] = best;
  }
  return effort[h.length - 1];
}

console.log(leastEffort(data[1], data.slice(2)));
