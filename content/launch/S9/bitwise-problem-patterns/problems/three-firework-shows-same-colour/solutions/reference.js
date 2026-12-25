const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the colour code of rocket i (0-indexed). Return the number of ways.
function countShows(n, k, a) {
  let total = 0;
  for (const code of a) total ^= code;
  let now = 0, behind = 0, ready = 0, ways = 0;
  for (let j = 0; j < n - 1; j++) {
    now ^= a[j];
    if (j >= k) {
      behind ^= a[j - k];
      if (behind === total) ready++;
    }
    if (now === 0) ways += ready;
  }
  return ways;
}

const n = data[0], k = data[1];
console.log(countShows(n, k, data.slice(2)));
