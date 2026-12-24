const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// checks holds [l, x]. Return one answer for each check.
function daysCovered(used, checks) {
  const n = used.length;
  const total = [0];
  for (const u of used) total.push(total[total.length - 1] + u);
  return checks.map(([l, x]) => {
    const limit = total[l - 1] + x;
    let lo = l - 1;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (total[mid] <= limit) lo = mid;
      else hi = mid - 1;
    }
    return lo - (l - 1);
  });
}

const [n, q] = data;
const used = data.slice(2, n + 2);
const checks = [];
for (let k = 0; k < q; k++) checks.push([data[n + 2 + 2 * k], data[n + 3 + 2 * k]]);
console.log(daysCovered(used, checks).join("\n"));
