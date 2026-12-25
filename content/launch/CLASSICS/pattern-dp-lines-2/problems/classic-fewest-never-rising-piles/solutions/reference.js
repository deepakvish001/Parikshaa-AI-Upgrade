const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function minPiles(h) {
  const tops = [];
  for (const x of h) {
    let lo = 0;
    let hi = tops.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tops[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    tops[lo] = x;
  }
  return tops.length;
}

console.log(String(minPiles(data.slice(1))));
