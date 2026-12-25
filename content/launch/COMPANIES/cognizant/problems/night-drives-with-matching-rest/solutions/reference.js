const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total pay under the run and rest rule.
function bestPay(a) {
  const n = a.length;
  const topOne = new Array(n + 4).fill(0);
  const topTwo = new Array(n + 4).fill(0);
  for (let i = 0; i < n; i++) {
    const one = a[i] + Math.max(topOne[i + 2], topTwo[i + 1]);
    let two = 0;
    if (i >= 1) two = a[i] + a[i - 1] + Math.max(topOne[i + 1], topTwo[i]);
    topOne[i + 4] = Math.max(topOne[i + 3], one);
    topTwo[i + 4] = Math.max(topTwo[i + 3], two);
  }
  return Math.max(topOne[n + 3], topTwo[n + 3]);
}

console.log(String(bestPay(data.slice(1))));
