const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// printers holds [t, c, r]. Return the smallest minute with m gears.
function earliestMinute(printers, k, m) {
  const n = printers.length;
  let low = 0;
  let high = Infinity;
  for (const [t, c, r] of printers) high = Math.min(high, Math.ceil(m / c) * (c * t + r));
  const made = new Float64Array(n);
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2);
    for (let i = 0; i < n; i++) {
      const [t, c, r] = printers[i];
      const length = c * t + r;
      made[i] = Math.min(m, Math.floor(mid / length) * c + Math.min(c, Math.floor((mid % length) / t)));
    }
    made.sort();
    let total = 0;
    for (let i = n - 1; i >= n - k; i--) total += made[i];
    if (total >= m) high = mid;
    else low = mid;
  }
  return high;
}

const [n, k, m] = data;
const printers = [];
for (let i = 0; i < n; i++) printers.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(String(earliestMinute(printers, k, m)));
