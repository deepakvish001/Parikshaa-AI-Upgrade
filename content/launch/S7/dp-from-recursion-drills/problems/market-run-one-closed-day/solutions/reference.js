const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestRun(days, f) {
  let plain = days[0];
  let shut = -1000000000;
  let best = days[0];
  for (let i = 1; i < days.length; i++) {
    const x = days[i];
    shut = Math.max(shut + x, plain - f);
    plain = Math.max(x, plain + x);
    best = Math.max(best, plain, shut);
  }
  return best;
}

console.log(bestRun(data.slice(2), data[1]));
