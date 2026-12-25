const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const M = 1000000007;
// a * b modulo M without losing digits: b is split into two 16-bit halves.
function mulMod(a, b) {
  return (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
}

// Return the number of search trees on n books, modulo 1000000007.
function countShapes(n) {
  const ways = new Array(n + 1).fill(0);
  ways[0] = 1;
  for (let size = 1; size <= n; size++) {
    let total = 0;
    for (let l = 0; l < size; l++) total = (total + mulMod(ways[l], ways[size - 1 - l])) % M;
    ways[size] = total;
  }
  return ways[n];
}

console.log(countShapes(data[0]));
