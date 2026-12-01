const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One pass of the Dutch national flag partition on the array of letters s, in place.
// Invariant while mid <= hi: s[0..lo-1] are R, s[lo..mid-1] are W, s[mid..hi] are not seen yet,
// s[hi+1..n-1] are B. A swap of a position with itself is skipped and not counted.
function flagSort(s) {
  let lo = 0, mid = 0, hi = s.length - 1, swaps = 0;
  while (mid <= hi) {
    if (s[mid] === "R") {
      if (lo !== mid) {
        [s[lo], s[mid]] = [s[mid], s[lo]];
        swaps++;
      }
      lo++;
      mid++;
    } else if (s[mid] === "W") {
      mid++;
    } else {
      if (mid !== hi) {
        [s[mid], s[hi]] = [s[hi], s[mid]];
        swaps++;
      }
      hi--;
    }
  }
  return swaps;
}

const s = data[1].split("");
const swaps = flagSort(s);
process.stdout.write(s.join("") + "\n" + swaps + "\n");
