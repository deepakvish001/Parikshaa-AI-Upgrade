const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function shortestCut(a) {
  const n = a.length;
  let left = 0;
  while (left + 1 < n && a[left] <= a[left + 1]) left++;
  if (left === n - 1) return 0;
  let right = n - 1;
  while (a[right - 1] <= a[right]) right--;
  let best = Math.min(n - left - 1, right);
  let j = right;
  for (let i = 0; i <= left; i++) {
    while (j < n && a[j] < a[i]) j++;
    best = Math.min(best, j - i - 1);
  }
  return best;
}

console.log(shortestCut(data.slice(1, data[0] + 1)));
