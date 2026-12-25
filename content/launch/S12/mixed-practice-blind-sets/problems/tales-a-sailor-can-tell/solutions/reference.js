const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of different believed tales modulo 1000000007.
function countTales(d, p) {
  const mod = 1000000007;
  const marks = Array.from(new Set(p)).sort((a, b) => a - b);
  const size = marks.length;
  const tree = new Array(size + 1).fill(0);
  const ending = new Array(size).fill(0);
  const lower = (key) => {
    let lo = 0, hi = size;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (marks[mid] < key) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let total = 0;
  for (const x of p) {
    const at = lower(x);
    let near = 1;
    for (let i = lower(x + d + 1); i > 0; i &= i - 1) near += tree[i];
    for (let i = lower(x - d); i > 0; i &= i - 1) near -= tree[i];
    near = ((near % mod) + mod) % mod;
    const change = near - ending[at];
    ending[at] = near;
    total = (((total + change) % mod) + mod) % mod;
    for (let i = at + 1; i <= size; i += i & -i) tree[i] = (tree[i] + change) % mod;
  }
  return total;
}

console.log(countTales(data[1], data.slice(2)));
