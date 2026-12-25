const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countDescents(n) {
  const mod = 1000000007;
  const one = new Array(n + 1).fill(0), two = new Array(n + 1).fill(0), three = new Array(n + 1).fill(0);
  let total = 0;
  for (let h = 1; h <= n; h++) {
    one[h] = h === 1 ? 1 : (two[h - 1] + three[h - 1]) % mod;
    if (h >= 2) two[h] = h === 2 ? 1 : (one[h - 2] + three[h - 2]) % mod;
    if (h >= 3) three[h] = h === 3 ? 1 : (one[h - 3] + two[h - 3]) % mod;
    total = (one[h] + two[h] + three[h]) % mod;
  }
  return total;
}

console.log(countDescents(data[0]));
