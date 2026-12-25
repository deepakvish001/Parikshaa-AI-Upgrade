const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [the number of days in the longest possible run, its first day].
function longestRun(c, m, budget) {
  const n = c.length;
  const before = [0];
  for (let i = 0; i < n; i++) before.push(before[i] + c[i]);
  const sums = [];
  const starts = [];
  let head = 0;
  let left = 0;
  let best = 0;
  let first = 0;
  for (let right = 0; right < n; right++) {
    const start = right - m + 1;
    if (start >= 0) {
      const saved = before[right + 1] - before[start];
      while (sums.length > head && sums[sums.length - 1] <= saved) {
        sums.pop();
        starts.pop();
      }
      sums.push(saved);
      starts.push(start);
    }
    while (starts.length > head && starts[head] < left) head++;
    while (right - left + 1 > m && before[right + 1] - before[left] - sums[head] > budget) {
      left++;
      while (starts[head] < left) head++;
    }
    if (right - left + 1 > best) {
      best = right - left + 1;
      first = left + 1;
    }
  }
  return [best, first];
}

console.log(longestRun(data.slice(3, 3 + data[0]), data[1], data[2]).join(" "));
