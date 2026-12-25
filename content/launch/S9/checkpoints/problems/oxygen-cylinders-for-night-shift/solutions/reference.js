const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fits(total, size, k, g) {
  const n = total.length - 1;
  const far = n + 1;
  const used = new Int32Array(n + 1).fill(far);
  const window = new Int32Array(n + 1);
  used[0] = 0;
  let head = 0;
  let tail = 0;
  let low = 0;
  for (let end = g; end <= n; end++) {
    const start = end - g;
    if (used[start] < far) {
      while (tail > head && used[window[tail - 1]] >= used[start]) tail--;
      window[tail++] = start;
    }
    while (total[end] - total[low] > size) low++;
    while (tail > head && window[head] < low) head++;
    if (tail > head) used[end] = used[window[head]] + 1;
  }
  return used[n] <= k;
}

// Return the smallest size such that the hours split into at most k blocks of at least g hours each.
function smallestCylinder(need, k, g) {
  const total = [0];
  for (const litres of need) total.push(total[total.length - 1] + litres);
  let low = 0;
  let high = total[total.length - 1];
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2);
    if (fits(total, mid, k, g)) high = mid;
    else low = mid;
  }
  return high;
}

console.log(String(smallestCylinder(data.slice(3), data[1], data[2])));
