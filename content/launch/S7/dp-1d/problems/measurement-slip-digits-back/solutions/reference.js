const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countReadings(s, lo, hi) {
  const n = s.length;
  const ways = new Array(n + 1).fill(0);
  ways[0] = 1;
  for (let i = 1; i <= n; i++) {
    let value = 0, power = 1, total = 0;
    for (let j = i - 1; j >= 0 && j >= i - 10; j--) {
      value += Number(s[j]) * power;
      power *= 10;
      if (s[j] !== "0" && value >= lo && value <= hi) total += ways[j];
    }
    ways[i] = total % 1000000007;
  }
  return ways[n];
}

console.log(countReadings(data[2], Number(data[0]), Number(data[1])));
