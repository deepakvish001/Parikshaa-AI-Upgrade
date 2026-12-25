const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w holds n weights. Return [size, start], start counted from 1.
function longestLoad(n, c, h, w) {
  const head = new Int32Array(n);
  let first = 0, end = 0, left = 0, total = 0, best = 0, start = 0;
  for (let right = 0; right < n; right++) {
    total += w[right];
    if (w[right] <= h) {
      while (end > first && w[head[end - 1]] <= w[right]) end--;
      head[end++] = right;
    }
    while (left <= right && total - (end > first ? w[head[first]] : 0) > c) {
      if (end > first && head[first] === left) first++;
      total -= w[left];
      left++;
    }
    if (right - left + 1 > best) {
      best = right - left + 1;
      start = left + 1;
    }
  }
  return [best, start];
}

const [n, c, h] = data;
console.log(longestLoad(n, c, h, data.slice(3)).join(" "));
