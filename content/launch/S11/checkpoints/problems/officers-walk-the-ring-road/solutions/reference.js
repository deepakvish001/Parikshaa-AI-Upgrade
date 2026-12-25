const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lastArrival(n, have, need) {
  const upto = [];
  let total = 0;
  for (const value of need) {
    total += value;
    upto.push(total);
  }
  const places = (x) => {
    const turns = Math.floor(x / n);
    return turns * total + upto[x - turns * n];
  };
  let left = 0;
  let right = Math.floor(n / 2);
  while (left < right) {
    const d = Math.floor((left + right) / 2);
    let low = -Infinity;
    let high = Infinity;
    let before = 0;
    for (let i = 0; i < n && low <= high; i++) {
      if (have[i] > 0) {
        low = Math.max(low, places(i - d - 1) - before);
        high = Math.min(high, places(i + d) - before - have[i]);
      }
      before += have[i];
    }
    if (low <= high) right = d;
    else left = d + 1;
  }
  return left;
}

const n = data[0];
console.log(lastArrival(n, data.slice(1, n + 1), data.slice(n + 1)));
