const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), d = Number(data[1]);
const w = new Array(n);
let heaviest = 0, total = 0;
for (let i = 0; i < n; i++) {
  w[i] = Number(data[2 + i]);
  if (w[i] > heaviest) heaviest = w[i];
  total += w[i];
}
// Load parcels in order; when the next one does not fit, the tempo leaves and a new day starts.
function daysAt(cap) {
  let days = 1, load = 0;
  for (let i = 0; i < n; i++) {
    if (load + w[i] > cap) {
      days++;
      load = w[i];
    } else {
      load += w[i];
    }
  }
  return days;
}
// Decision: can capacity cap ship all parcels, in order, in d days? If cap works, cap + 1 works.
// lo = max(w): a smaller tempo cannot carry the heaviest parcel. hi = sum(w): 1 day carries everything.
let lo = heaviest, hi = total, ans = total;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (daysAt(mid) <= d) {
    ans = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}
process.stdout.write(ans + "\n");
