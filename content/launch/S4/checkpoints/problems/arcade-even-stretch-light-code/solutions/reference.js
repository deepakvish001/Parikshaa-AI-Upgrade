const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Count the blocks of even length whose XOR is k.
function countEvenMatches(k, a) {
  const seen = [new Int32Array(1 << 17), new Int32Array(1 << 17)];
  seen[0][0] = 1;
  let prefix = 0, total = 0;
  for (let i = 1; i <= a.length; i++) {
    prefix ^= a[i - 1];
    total += seen[i % 2][prefix ^ k];
    seen[i % 2][prefix]++;
  }
  return total;
}

console.log(String(countEvenMatches(data[1], data.slice(2))));
