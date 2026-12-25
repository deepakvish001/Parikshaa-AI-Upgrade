const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the three 1-based starting plots.
function bestBlocks(a, k) {
  const n = a.length;
  const m = n - k + 1;
  const w = new Array(m).fill(0);
  for (let i = 0; i < k; i++) w[0] += a[i];
  for (let i = 1; i < m; i++) w[i] = w[i - 1] + a[i + k - 1] - a[i - 1];
  const left = new Int32Array(m);
  const right = new Int32Array(m);
  for (let i = 1; i < m; i++) left[i] = w[i] > w[left[i - 1]] ? i : left[i - 1];
  right[m - 1] = m - 1;
  for (let i = m - 2; i >= 0; i--) right[i] = w[i] >= w[right[i + 1]] ? i : right[i + 1];
  let top = -1;
  let ans = [1, 1, 1];
  for (let mid = k; mid < m - k; mid++) {
    const x = left[mid - k];
    const y = right[mid + k];
    const total = w[x] + w[mid] + w[y];
    if (total > top) {
      top = total;
      ans = [x + 1, mid + 1, y + 1];
    }
  }
  return ans;
}

console.log(bestBlocks(data.slice(2), data[1]).join(" "));
