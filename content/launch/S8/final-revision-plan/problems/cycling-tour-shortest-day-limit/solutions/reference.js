const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function daysNeeded(a, d, w, limit) {
  let days = 1, today = 0;
  for (const stretch of a) {
    if (today + stretch > limit) {
      days++;
      today = w;
      if (today + stretch > limit) return d + 1;
    }
    today += stretch;
  }
  return days;
}

// Return the smallest daily limit that finishes the tour in at most d days.
function smallestLimit(a, d, w) {
  let low = 0, high = 0;
  for (const stretch of a) {
    low = Math.max(low, stretch);
    high += stretch;
  }
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (daysNeeded(a, d, w, mid) <= d) high = mid;
    else low = mid + 1;
  }
  return low;
}

console.log(smallestLimit(data.slice(3), data[1], data[2]));
