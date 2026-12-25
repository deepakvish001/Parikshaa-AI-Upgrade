const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function below(go, x) {
  let lo = 0, hi = go.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (go[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}
// come and go are 0-indexed. Return [low, high] with indexes counted from 1, or null.
function possibleReadings(n, a, b, come, go) {
  for (let i = 0; i < n; i++)
    if (go[i] - come[i] < a || go[i] - come[i] > b) return null;
  const right = new Int32Array(n).fill(n - 1);
  const left = new Int32Array(n);
  for (let i = n - 2; i >= 0; i--) right[i] = go[i] - come[i + 1] >= a ? right[i + 1] : i;
  for (let i = 1; i < n; i++) left[i] = go[i] - come[i - 1] <= b ? left[i - 1] : i;
  const low = [], high = [];
  for (let i = 0; i < n; i++) {
    low.push(Math.max(left[i], below(go, come[i] + a)) + 1);
    high.push(Math.min(right[i], below(go, come[i] + b + 1) - 1) + 1);
  }
  return [low, high];
}

const [n, a, b] = data;
const result = possibleReadings(n, a, b, data.slice(3, 3 + n), data.slice(3 + n));
if (result === null) console.log(-1);
else console.log(result[0].map((x, i) => x + " " + result[1][i]).join("\n"));
