const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The largest number of halts.
function mostHalts(n, lo, hi, h) {
  const heights = [...new Set(h)].sort((a, b) => a - b);
  const size = heights.length;
  const below = (x) => {
    let l = 0, r = size;
    while (l < r) {
      const mid = (l + r) >> 1;
      if (heights[mid] < x) l = mid + 1;
      else r = mid;
    }
    return l;
  };
  const tree = new Int32Array(2 * size);
  let answer = 0;
  for (const x of h) {
    let left = below(x - hi) + size, right = below(x - lo + 1) + size, before = 0;
    for (; left < right; left >>= 1, right >>= 1) {
      if (left & 1) before = Math.max(before, tree[left++]);
      if (right & 1) before = Math.max(before, tree[--right]);
    }
    const length = before + 1;
    answer = Math.max(answer, length);
    for (let at = below(x) + size; at > 0; at >>= 1) tree[at] = Math.max(tree[at], length);
  }
  return answer;
}

console.log(mostHalts(data[0], data[1], data[2], data.slice(3)));
