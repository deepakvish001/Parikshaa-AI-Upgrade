const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// moisture[i] is the moisture of plot i. Return the best score for width 1, 2, ..., n.
function bestStrips(moisture) {
  const n = moisture.length;
  const best = new Array(n + 1).fill(0);
  const stack = [];
  for (let i = 0; i <= n; i++) {
    const now = i < n ? moisture[i] : 0;
    while (stack.length && moisture[stack[stack.length - 1]] >= now) {
      const plot = stack.pop();
      const left = stack.length ? stack[stack.length - 1] : -1;
      const width = i - left - 1;
      best[width] = Math.max(best[width], moisture[plot]);
    }
    if (i < n) stack.push(i);
  }
  for (let width = n - 1; width >= 1; width--) best[width] = Math.max(best[width], best[width + 1]);
  return best.slice(1);
}

const n = data[0];
console.log(bestStrips(data.slice(1, n + 1)).join(" "));
