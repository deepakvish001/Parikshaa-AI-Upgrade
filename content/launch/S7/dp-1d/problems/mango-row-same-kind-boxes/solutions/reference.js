const s = require("fs").readFileSync(0, "utf8").trim();

function countPackings(s) {
  const n = s.length;
  const ways = new Array(n + 1).fill(0);
  ways[0] = 1;
  for (let i = 2; i <= n; i++) {
    let total = 0;
    if (s[i - 1] === s[i - 2]) {
      total += ways[i - 2];
      if (i >= 3 && s[i - 2] === s[i - 3]) total += ways[i - 3];
    }
    ways[i] = total % 1000000007;
  }
  return ways[n];
}

console.log(countPackings(s));
