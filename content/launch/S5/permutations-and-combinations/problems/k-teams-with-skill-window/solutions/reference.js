const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// a is sorted (weakest first) and pre[i] = a[0] + ... + a[i - 1].
// Counts the ways to pick `need` more players from a[start..] so that
// total + their skills lands in [low, high]. Totals stay below 2^53, so numbers are exact.
function countTeams(a, pre, start, need, total, low, high) {
  const n = a.length;
  if (need === 0) return low <= total && total <= high ? 1 : 0;
  if (n - start < need) return 0;
  if (total + pre[n] - pre[n - need] < low) return 0; // even the strongest left are too weak
  let count = 0;
  for (let i = start; i <= n - need; i++) {
    if (total + pre[i + need] - pre[i] > high) break; // even the cheapest left are too strong
    count += countTeams(a, pre, i + 1, need - 1, total + a[i], low, high);
  }
  return count;
}

const [n, k, low, high] = data;
const a = data.slice(4, 4 + n).sort((x, y) => x - y);
const pre = [0];
for (const x of a) pre.push(pre[pre.length - 1] + x);
console.log(String(countTeams(a, pre, 0, k, 0, low, high)));
