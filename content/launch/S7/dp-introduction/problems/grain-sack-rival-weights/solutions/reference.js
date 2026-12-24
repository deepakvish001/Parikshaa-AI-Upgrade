const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestEarning(weights, d) {
  const money = new Array(100001).fill(0);
  for (const w of weights) money[w] += w;
  const best = new Array(100001).fill(0);
  for (let w = 1; w <= 100000; w++) {
    const before = w > d ? best[w - d - 1] : 0;
    best[w] = Math.max(best[w - 1], before + money[w]);
  }
  return best[100000];
}

console.log(bestEarning(data.slice(2), data[1]));
