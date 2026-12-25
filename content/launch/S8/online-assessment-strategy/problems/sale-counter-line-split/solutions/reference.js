const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest finish time, or -1.
function finishTime(t, k, m) {
  if (k * m < t.length) return -1;
  let low = 0, high = 0;
  for (const x of t) {
    low = Math.max(low, x);
    high += x;
  }
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let used = 1, load = 0, people = 0;
    for (const x of t) {
      if (load + x > mid || people === m) {
        used++;
        load = 0;
        people = 0;
      }
      load += x;
      people++;
    }
    if (used <= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

console.log(String(finishTime(data.slice(3), data[1], data[2])));
