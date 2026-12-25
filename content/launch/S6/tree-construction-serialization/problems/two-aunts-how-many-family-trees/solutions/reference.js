const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of trees modulo 1000000007.
function countFamilies(first, last) {
  const n = first.length;
  const where = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) where[last[i]] = i;
  let ways = 1;
  for (let i = 0; i + 1 < n; i++) {
    const after = where[first[i + 1]] + 1;
    if (after < n && last[after] === first[i]) ways = (ways * 2) % 1000000007;
  }
  return ways;
}

const n = data[0];
console.log(countFamilies(data.slice(1, n + 1), data.slice(n + 1)));
