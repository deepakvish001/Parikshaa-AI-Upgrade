const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
let power = data[1];
const a = Float64Array.from(data.slice(2, 2 + n)).sort();   // numeric sort
let lo = 0, hi = n - 1;   // the cheapest and the dearest card not used yet
let score = 0, best = 0;
while (lo <= hi) {
  if (power >= a[lo]) {
    power -= a[lo++];
    score++;
    if (score > best) best = score;
  } else if (score > 0 && lo < hi) {
    power += a[hi--];
    score--;
  } else {
    break;
  }
}
process.stdout.write(best + "\n");
