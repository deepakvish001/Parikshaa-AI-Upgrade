function countBundles(s, D) {
  const MOD = 1000000007;
  const n = s.length;
  const offset = 2 * n + 2, size = 4 * n + 5;
  const bucket = new Array(size).fill(0);
  const at = (i) => (i >= 0 && i < size ? bucket[i] : 0);
  bucket[offset] = 1;
  let total = offset, window = 1, ways = 1;
  for (let i = 0; i < n; i++) {
    if (s[i] === "C") {
      total++;
      window += at(total + D) - at(total - D - 1);
    } else {
      total--;
      window += at(total - D) - at(total + D + 1);
    }
    window = ((window % MOD) + MOD) % MOD;
    ways = window;
    bucket[total] = (bucket[total] + ways) % MOD;
    window += ways;
  }
  return ways;
}

function main() {
  const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
  console.log(String(countBundles(data[2], Number(data[1]))));
}

main();
