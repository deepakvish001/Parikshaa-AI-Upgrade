const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p holds n percents, changes holds [i, x] with i from 1. Return q + 1 numbers.
function patchForecast(n, p, changes) {
  const a = [0, ...p, 0];
  let total = 0;
  for (let i = 1; i <= n; i++) total += a[i] * (100 - a[i - 1]);
  const out = [total];
  const pair = (i) => a[i] * (100 - a[i - 1]) + (i < n ? a[i + 1] * (100 - a[i]) : 0);
  for (const [i, x] of changes) {
    const before = pair(i);
    a[i] = x;
    total += pair(i) - before;
    out.push(total);
  }
  return out;
}

const n = data[0];
const q = data[1];
const p = data.slice(2, 2 + n);
const changes = [];
for (let k = 0; k < q; k++) changes.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
console.log(patchForecast(n, p, changes).join(" "));
