const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] coins lie on square x[i]. Return the number of pushes.
function totalPushes(x, a) {
  const piles = x.map((v, i) => [v, a[i]]).sort((p, q) => p[0] - q[0]);
  const FAR = 4e9;
  // empty squares as segments: left of the current square, and from it to the right; the nearest is on top
  const left = [[-FAR, piles[0][0] - 1]], right = [[piles[0][0], FAR]];
  let pushes = 0;
  for (const [at, coins] of piles) {
    while (right[right.length - 1][0] < at) {
      const [lo, hi] = right.pop();
      if (hi < at) {
        left.push([lo, hi]);
      } else {
        left.push([lo, at - 1]);
        right.push([at, hi]);
      }
    }
    for (let c = 0; c < coins; c++) {
      const near = right[right.length - 1];
      const r = near[0]++;
      if (near[0] > near[1]) right.pop();
      if (r === at) continue;
      const other = left[left.length - 1];
      const l = other[1]--;
      if (other[0] > other[1]) left.pop();
      pushes += (at - l) * (r - at);
      const hole = l + r - at;
      if (hole < at) left.push([hole, hole]);
      else right.push([hole, hole]);
    }
  }
  return pushes;
}

const n = data[0];
const x = [], a = [];
for (let i = 0; i < n; i++) {
  x.push(data[1 + 2 * i]);
  a.push(data[2 + 2 * i]);
}
console.log(totalPushes(x, a));
