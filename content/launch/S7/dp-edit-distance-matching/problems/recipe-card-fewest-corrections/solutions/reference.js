const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestFixes(a, b) {
  const m = b.length;
  let prev = Array.from({ length: m + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= m; j++) {
      cur[j] = Math.min(prev[j - 1] + (a[i - 1] !== b[j - 1] ? 1 : 0), prev[j] + 1, cur[j - 1] + 1);
    }
    prev = cur;
  }
  return prev[m];
}

console.log(fewestFixes(words[0], words[1]));
