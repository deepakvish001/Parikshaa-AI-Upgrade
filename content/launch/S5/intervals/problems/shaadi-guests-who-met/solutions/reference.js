const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// How many values in the sorted array arr are <= x (strict = false) or < x (strict = true).
function countUpTo(arr, x, strict) {
  let lo = 0, hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (strict ? arr[mid] < x : arr[mid] <= x) lo = mid + 1; else hi = mid;
  }
  return lo;
}

// met[i] = (n - 1) - (ends <= a_i) - (starts >= b_i); touching is not meeting.
// Returns [pairs, best guest, best count]. Pairs stay below 2^53, so a Number is exact.
function meetings(sa, sb) {
  const n = sa.length;
  const starts = Int32Array.from(sa).sort();
  const ends = Int32Array.from(sb).sort();
  let total = 0, bestGuest = 0, best = -1;
  for (let i = 0; i < n; i++) {
    const gone = countUpTo(ends, sa[i], false);
    const later = n - countUpTo(starts, sb[i], true);
    const met = n - 1 - gone - later;
    total += met;
    if (met > best) { best = met; bestGuest = i + 1; }
  }
  return [total / 2, bestGuest, best];
}

const n = Number(data[0]);
const sa = new Array(n), sb = new Array(n);
for (let k = 0; k < n; k++) {
  sa[k] = Number(data[1 + 2 * k]);
  sb[k] = Number(data[2 + 2 * k]);
}
const [pairs, who, cnt] = meetings(sa, sb);
process.stdout.write(`${pairs}\n${who} ${cnt}\n`);
