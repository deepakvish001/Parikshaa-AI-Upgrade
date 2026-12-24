const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function reworkCost(a, b, f) {
  const m = b.length;
  let prev = Array.from({ length: m + 1 }, (_, j) => j * f);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i * f];
    for (let j = 1; j <= m; j++) {
      cur[j] = Math.min(prev[j - 1] + Math.abs(a[i - 1] - b[j - 1]), prev[j] + f, cur[j - 1] + f);
    }
    prev = cur;
  }
  return prev[m];
}

const [n, m, f] = data;
console.log(String(reworkCost(data.slice(3, 3 + n), data.slice(3 + n, 3 + n + m), f)));
