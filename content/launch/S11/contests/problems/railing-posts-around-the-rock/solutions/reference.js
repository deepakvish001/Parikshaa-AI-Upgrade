const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function enough(posts, rocks, k, d) {
  let used = 0;
  let j = 0;
  let cur = posts[0];
  for (let i = 1; i < posts.length; i++) {
    while (posts[i] - cur > d) {
      let pos = cur + d;
      while (j < rocks.length && rocks[j][1] <= pos) j++;
      if (j < rocks.length && rocks[j][0] < pos) pos = rocks[j][0];
      if (pos <= cur) return false;
      cur = pos;
      used++;
      if (used > k) return false;
    }
    cur = posts[i];
  }
  return true;
}
// posts is increasing; rocks holds [x, y] from left to right. Return the smallest widest gap.
function smallestGap(posts, rocks, k) {
  let lo = 1;
  let hi = 1;
  for (let i = 1; i < posts.length; i++) hi = Math.max(hi, posts[i] - posts[i - 1]);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (enough(posts, rocks, k, mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

const n = data[0];
const z = data[1];
const k = data[2];
const posts = data.slice(3, 3 + n);
const rocks = [];
for (let i = 0; i < z; i++) rocks.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(String(smallestGap(posts, rocks, k)));
