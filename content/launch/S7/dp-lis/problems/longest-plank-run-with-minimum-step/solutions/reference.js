const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The largest number of planks in a rail.
function longestRun(n, d, len) {
  const ends = [];
  for (const x of len) {
    let lo = 0, hi = ends.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ends[mid] <= x - d) lo = mid + 1;
      else hi = mid;
    }
    if (lo === ends.length) ends.push(x);
    else if (x < ends[lo]) ends[lo] = x;
  }
  return ends.length;
}

console.log(longestRun(data[0], data[1], data.slice(2)));
