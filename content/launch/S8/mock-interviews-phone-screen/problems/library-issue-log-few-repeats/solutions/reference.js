const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// book is the issue log. Return [length, start], start counted from 1.
function longestRun(n, k, book) {
  const inside = new Int32Array(100001);
  let repeats = 0, left = 0, best = 0, at = 0;
  for (let right = 0; right < n; right++) {
    if (inside[book[right]] > 0) repeats++;
    inside[book[right]]++;
    while (repeats > k) {
      inside[book[left]]--;
      if (inside[book[left]] > 0) repeats--;
      left++;
    }
    if (right - left + 1 > best) {
      best = right - left + 1;
      at = left + 1;
    }
  }
  return [best, at];
}

console.log(longestRun(data[0], data[1], data.slice(2)).join(" "));
