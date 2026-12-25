const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [length, start] of the longest run with at most one heavy seller.
function longestRun(n, k, seller) {
  const cnt = new Int32Array(100001);
  let heavy = 0, left = 0, best = 0, start = 0;
  for (let r = 0; r < n; r++) {
    if (++cnt[seller[r]] === k + 1) heavy++;
    while (heavy > 1) {
      if (cnt[seller[left]] === k + 1) heavy--;
      cnt[seller[left]]--;
      left++;
    }
    if (r - left + 1 > best) {
      best = r - left + 1;
      start = left + 1;
    }
  }
  return [best, start];
}

const n = data[0], k = data[1];
console.log(longestRun(n, k, data.slice(2, 2 + n)).join(" "));
