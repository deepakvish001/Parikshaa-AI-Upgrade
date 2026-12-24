const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestEarning(weights) {
  const money = new Array(100001).fill(0);
  for (const w of weights) money[w] += w;
  let before = 0;
  let last = 0;
  for (let w = 1; w <= 100000; w++) {
    [before, last] = [last, Math.max(last, before + money[w])];
  }
  return last;
}

console.log(bestEarning(data.slice(1)));
