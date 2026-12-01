const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);

// Stretches with at most lim odd house numbers, counted by the delivery where they end.
// -3 % 2 is -1 in JavaScript too, so the odd test is !== 0. The total stays below 2^53.
function atMost(lim) {
  if (lim < 0) return 0;
  let total = 0, odd = 0, left = 0;
  for (let right = 0; right < n; right++) {
    if (a[right] % 2 !== 0) odd++;
    while (odd > lim) {
      if (a[left] % 2 !== 0) odd--;
      left++;
    }
    total += right - left + 1;
  }
  return total;
}

process.stdout.write(String(atMost(k) - atMost(k - 1)) + "\n");
