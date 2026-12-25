const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function atMost(c, limit) {
  if (limit < 0) return 0;
  const cnt = new Int32Array(100001);
  let score = 0, total = 0, left = 0;
  for (let right = 0; right < c.length; right++) {
    score += cnt[c[right]];
    cnt[c[right]]++;
    while (score > limit) {
      cnt[c[left]]--;
      score -= cnt[c[left]];
      left++;
    }
    total += right - left + 1;
  }
  return total;
}

// Count the blocks whose number of equal pairs is between lo and hi.
function countBalancedBlocks(lo, hi, c) {
  return atMost(c, hi) - atMost(c, lo - 1);
}

console.log(String(countBalancedBlocks(data[1], data[2], data.slice(3))));
