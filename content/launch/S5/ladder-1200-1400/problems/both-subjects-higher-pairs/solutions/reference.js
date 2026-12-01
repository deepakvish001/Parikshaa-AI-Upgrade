const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// Sorts s[lo..hi) ascending; returns the pairs i < j with s[i] < s[j].
// The count stays below 2.5 * 10^9, far below 2^53, so a Number is exact.
function countPairs(s, tmp, lo, hi) {
  if (hi - lo <= 1) return 0;
  const mid = (lo + hi) >> 1;
  let total = countPairs(s, tmp, lo, mid) + countPairs(s, tmp, mid, hi);
  let i = lo, j = mid, k = lo;
  while (i < mid && j < hi) {
    if (s[i] < s[j]) tmp[k++] = s[i++];
    else {
      total += i - lo;
      tmp[k++] = s[j++];
    }
  }
  while (i < mid) tmp[k++] = s[i++];
  while (j < hi) {
    total += mid - lo;
    tmp[k++] = s[j++];
  }
  for (k = lo; k < hi; k++) s[k] = tmp[k];
  return total;
}

function higherPairs(marks) {
  // Sort by maths; equal maths go science HIGH to LOW, so they are never counted.
  marks.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const s = marks.map((p) => p[1]);
  return countPairs(s, new Array(s.length).fill(0), 0, s.length);
}

const n = Number(data[0]);
const marks = [];
for (let i = 0; i < n; i++) marks.push([Number(data[1 + 2 * i]), Number(data[2 + 2 * i])]);
process.stdout.write(String(higherPairs(marks)) + "\n");
