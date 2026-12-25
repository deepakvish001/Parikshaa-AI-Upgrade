const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of sets of boxes with total price k, modulo 1000000007.
function countBills(n, k, p) {
  const ways = new Array(k + 1).fill(0);
  ways[0] = 1;
  for (const x of p) {
    for (let s = k; s >= x; s--) {
      ways[s] = (ways[s] + ways[s - x]) % 1000000007;
    }
  }
  return ways[k];
}

console.log(countBills(data[0], data[1], data.slice(2)));
