const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstDays(change, asks) {
  const peak = [];
  let balance = 0, best = 0;
  for (const delta of change) {
    balance += delta;
    best = Math.max(best, balance);
    peak.push(best);
  }
  return asks.map((x) => {
    let lo = 0, hi = peak.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (peak[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return lo < peak.length ? lo + 1 : -1;
  });
}

const n = data[0];
console.log(firstDays(data.slice(2, 2 + n), data.slice(2 + n)).join(" "));
