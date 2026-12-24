const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastLoss(s, x, r) {
  const n = x.length;
  const m = n + 1;
  let k = 0;
  while (k < n && x[k] < s) k++;
  const at = [...x.slice(0, k), s, ...x.slice(k)];
  const rate = [...r.slice(0, k), 0, ...r.slice(k)];
  const pre = [0];
  for (const v of rate) pre.push(pre[pre.length - 1] + v);
  const total = pre[m];
  let left = new Array(m).fill(Infinity);
  let right = new Array(m).fill(Infinity);
  for (let i = k; i >= 0; i--) {
    const belowLeft = left;
    const belowRight = right;
    left = new Array(m).fill(Infinity);
    right = new Array(m).fill(Infinity);
    for (let j = k; j < m; j++) {
      if (i === k && j === k) {
        left[j] = right[j] = 0;
        continue;
      }
      if (i < k) {
        const out = total - pre[j + 1] + pre[i + 1];
        left[j] = Math.min(belowLeft[j] + 2 * (at[i + 1] - at[i]) * out, belowRight[j] + 2 * (at[j] - at[i]) * out);
      }
      if (j > k) {
        const out = total - pre[j] + pre[i];
        right[j] = Math.min(right[j - 1] + (at[j] - at[j - 1]) * out, left[j - 1] + (at[j] - at[i]) * out);
      }
    }
  }
  return Math.min(left[m - 1], right[m - 1]);
}

const n = data[0];
console.log(String(leastLoss(data[1], data.slice(2, 2 + n), data.slice(2 + n))));
