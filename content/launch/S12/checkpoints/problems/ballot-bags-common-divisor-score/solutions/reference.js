const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total of (gcd of the bag - C) over all bags.
function bestScore(n, L, C, a) {
  const table = [new Array(n + 1).fill(0)];
  while (1 << table.length <= n + 1) table.push(new Array(n + 1).fill(0));
  let groups = [];
  for (let i = 0; i < n; i++) {
    const lowest = i - L + 1;
    const fresh = [];
    for (const [old, first, last] of groups) {
      if (last < lowest) continue;
      let x = old;
      let y = a[i];
      while (y) {
        const r = x % y;
        x = y;
        y = r;
      }
      if (fresh.length && fresh[fresh.length - 1][0] === x) fresh[fresh.length - 1][2] = last;
      else fresh.push([x, Math.max(first, lowest), last]);
    }
    if (fresh.length && fresh[fresh.length - 1][0] === a[i]) fresh[fresh.length - 1][2] = i;
    else fresh.push([a[i], i, i]);
    groups = fresh;
    let top = -Infinity;
    for (const [g, first, last] of groups) {
      const level = 31 - Math.clz32(last - first + 1);
      const here = Math.max(table[level][last], table[level][first + (1 << level) - 1]) + g - C;
      top = Math.max(top, here);
    }
    const end = i + 1;
    table[0][end] = top;
    for (let level = 1; 1 << level <= end + 1; level++)
      table[level][end] = Math.max(table[level - 1][end], table[level - 1][end - (1 << (level - 1))]);
  }
  return table[0][n];
}

console.log(String(bestScore(data[0], data[1], data[2], data.slice(3))));
