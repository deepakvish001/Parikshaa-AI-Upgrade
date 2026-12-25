const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fits(rows, x, y) {
  const extra = [Math.min(x, y), Math.max(x, y)];
  let running = 0;
  let k = 0;
  let i = 0;
  let e = 0;
  while (i < rows.length || e < 2) {
    const points = e < 2 && (i >= rows.length || extra[e] <= rows[i]) ? extra[e++] : rows[i++];
    running += points;
    k++;
    if (running < k * (k - 1)) return false;
  }
  return true;
}

// Return [smallest, largest] points of team A, or null when impossible.
function smudgedRange(n, known) {
  const rows = Float64Array.from(known).sort();
  let total = 0;
  for (const points of rows) total += points;
  const rest = n * (n - 1) - total;
  if (rest < 0) return null;
  let lo = 0;
  let hi = Math.floor(rest / 2);
  if (!fits(rows, hi, rest - hi)) return null;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (fits(rows, mid, rest - mid)) hi = mid;
    else lo = mid + 1;
  }
  return [lo, rest - lo];
}

const answer = smudgedRange(data[0], data.slice(1));
console.log(answer === null ? "-1" : answer.join(" "));
