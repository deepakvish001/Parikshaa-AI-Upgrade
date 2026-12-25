const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total pay divided by total minutes.
function bestRate(pay, minutes, hop) {
  const n = pay.length;
  let low = 0, high = 0;
  for (let i = 0; i < n; i++) high = Math.max(high, pay[i] / minutes[i]);
  const total = new Float64Array(n);
  const window = new Int32Array(n);
  for (let it = 0; it < 50; it++) {
    const rate = (low + high) / 2;
    total[0] = pay[0] - rate * minutes[0];
    let head = 0, tail = 1;
    window[0] = 0;
    for (let i = 1; i < n; i++) {
      if (window[head] < i - hop) head++;
      total[i] = total[window[head]] + pay[i] - rate * minutes[i];
      while (tail > head && total[window[tail - 1]] <= total[i]) tail--;
      window[tail++] = i;
    }
    if (total[n - 1] >= 0) low = rate;
    else high = rate;
  }
  return low;
}

const [n, hop] = data;
console.log(bestRate(data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), hop).toFixed(9));
