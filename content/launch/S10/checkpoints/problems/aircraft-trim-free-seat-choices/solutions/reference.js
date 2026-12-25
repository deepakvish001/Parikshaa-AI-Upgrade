const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function smallestTilt(s) {
  let lo = 1;
  let hi = s.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    let low = 0;
    let high = 0;
    let ok = true;
    for (let i = 0; i < s.length; i++) {
      low += s[i] === "L" ? 1 : -1;
      high += s[i] === "R" ? -1 : 1;
      if (low < -mid) low += 2;
      if (high > mid) high -= 2;
      if (low > high) {
        ok = false;
        break;
      }
    }
    if (ok) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

console.log(smallestTilt(data[0]));
