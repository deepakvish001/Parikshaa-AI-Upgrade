const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return an array with the total steps for every query.
function levelSteps(a, queries) {
  const b = Float64Array.from(a).sort();
  const n = b.length;
  const pre = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + b[i];
  return queries.map((x) => {
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (b[mid] <= x) lo = mid + 1;
      else hi = mid;
    }
    return x * lo - pre[lo] + (pre[n] - pre[lo] - x * (n - lo));
  });
}

const n = data[0];
const q = data[1];
console.log(levelSteps(data.slice(2, 2 + n), data.slice(2 + n, 2 + n + q)).join("\n"));
