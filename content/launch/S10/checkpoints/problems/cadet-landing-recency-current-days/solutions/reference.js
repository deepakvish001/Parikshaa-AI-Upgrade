const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// days: the landing days in any order. Return the number of current days.
function currentDays(k, w, days) {
  const sorted = Int32Array.from(days).sort();
  let total = 0;
  let counted = 0;
  for (let i = 0; i + k <= sorted.length; i++) {
    const start = Math.max(sorted[i + k - 1], counted + 1);
    const end = sorted[i] + w - 1;
    if (start <= end) {
      total += end - start + 1;
      counted = end;
    }
  }
  return total;
}

const [n, k, w] = data;
console.log(String(currentDays(k, w, data.slice(3, 3 + n))));
