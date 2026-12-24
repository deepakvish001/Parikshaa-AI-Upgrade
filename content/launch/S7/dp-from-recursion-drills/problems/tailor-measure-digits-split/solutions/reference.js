const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function splitWays(s, lo, hi) {
  const n = s.length;
  const ways = new Array(n + 1).fill(0);
  ways[0] = 1;
  for (let i = 1; i <= n; i++) {
    let total = 0;
    for (let len = 1; len <= 3 && len <= i; len++) {
      if (s[i - len] === "0") continue;
      const value = Number(s.slice(i - len, i));
      if (value >= lo && value <= hi) total += ways[i - len];
    }
    ways[i] = total % 1000000007;
  }
  return ways[n];
}

console.log(splitWays(data[0], Number(data[1]), Number(data[2])));
