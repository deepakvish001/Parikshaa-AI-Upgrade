const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestRun(profit) {
  let plain = -Infinity, used = -Infinity, best = -Infinity;
  for (const p of profit) {
    used = Math.max(2 * p, plain + 2 * p, used + p);
    plain = Math.max(p, plain + p);
    best = Math.max(best, plain, used);
  }
  return best;
}

console.log(bestRun(data.slice(1)));
