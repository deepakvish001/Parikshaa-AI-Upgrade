const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function longestRepeat(s, g) {
  const n = s.length;
  let prev = new Int32Array(n + 1);
  let cur = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
      if (j - i >= g && s[j - 1] === s[i - 1]) cur[j] = prev[j - 1] + 1;
      else cur[j] = Math.max(prev[j], cur[j - 1]);
    }
    [prev, cur] = [cur, prev];
  }
  return prev[n];
}

console.log(longestRepeat(data[0], Number(data[1])));
