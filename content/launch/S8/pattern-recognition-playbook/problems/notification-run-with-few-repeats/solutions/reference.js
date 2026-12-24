const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the length of the longest stretch with at most k repeats.
function longestCalm(apps, k) {
  const seen = new Map();
  let repeats = 0, left = 0, best = 0;
  for (let right = 0; right < apps.length; right++) {
    const before = seen.get(apps[right]) || 0;
    if (before > 0) repeats++;
    seen.set(apps[right], before + 1);
    while (repeats > k) {
      const old = apps[left];
      const now = seen.get(old) - 1;
      seen.set(old, now);
      if (now > 0) repeats--;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

const [n, k, ...apps] = data;
console.log(String(longestCalm(apps, k)));
