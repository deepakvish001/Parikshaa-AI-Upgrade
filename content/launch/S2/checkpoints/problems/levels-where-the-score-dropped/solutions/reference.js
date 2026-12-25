const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function biggestDrop(n, score) {
  let drops = 0;
  let best = 0;
  for (let i = 1; i < n; i++) {
    const fall = score[i - 1] - score[i];
    if (fall > 0) {
      drops++;
      best = Math.max(best, fall);
    }
  }
  return [drops, best];
}

console.log(biggestDrop(data[0], data.slice(1)).join(" "));
