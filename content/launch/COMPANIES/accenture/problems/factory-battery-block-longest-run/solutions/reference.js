const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// use[0..n-1]. Return [length, first hour counted from 1].
function longestRun(n, k, budget, use) {
  const pre = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + use[i];
  const starts = new Int32Array(n);
  let head = 0;
  let tail = 0;
  let left = 0;
  let best = 0;
  let first = 0;
  for (let right = 0; right < n; right++) {
    const s = right - k + 1;
    if (s >= 0) {
      while (tail > head && pre[starts[tail - 1] + k] - pre[starts[tail - 1]] <= pre[s + k] - pre[s]) tail--;
      starts[tail++] = s;
    }
    while (right - left + 1 > k) {
      while (starts[head] < left) head++;
      const top = starts[head];
      if (pre[right + 1] - pre[left] - (pre[top + k] - pre[top]) <= budget) break;
      left++;
    }
    if (right - left + 1 > best) {
      best = right - left + 1;
      first = left + 1;
    }
  }
  return [best, first];
}

const [n, k, budget] = data;
console.log(longestRun(n, k, budget, data.slice(3)).join(" "));
