const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function kthCharge(n, k, w) {
  const before = new Int32Array(n).fill(-1);
  const after = new Int32Array(n).fill(n);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && w[stack[stack.length - 1]] >= w[i]) after[stack.pop()] = i;
    before[i] = stack.length ? stack[stack.length - 1] : -1;
    stack.push(i);
  }
  let low = 1, high = 1;
  for (let i = 0; i < n; i++) high = Math.max(high, w[i] * (after[i] - before[i] - 1));
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let found = 0;
    for (let i = 0; i < n; i++) {
      const a = i - before[i], b = after[i] - i;
      const most = Math.min(Math.floor(mid / w[i]), a + b - 1);
      found += (most * (most + 1)) / 2;
      if (most > a) found -= ((most - a) * (most - a + 1)) / 2;
      if (most > b) found -= ((most - b) * (most - b + 1)) / 2;
    }
    if (found >= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

console.log(String(kthCharge(data[0], data[1], data.slice(2))));
