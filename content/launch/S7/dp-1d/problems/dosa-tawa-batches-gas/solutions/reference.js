const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastMinutes(t, k, c) {
  const n = t.length;
  const best = new Array(n + 1).fill(0);
  for (let i = 1; i <= n; i++) {
    let slow = 0, low = Infinity;
    for (let j = i - 1; j >= 0 && j >= i - k; j--) {
      if (t[j] > slow) slow = t[j];
      if (best[j] + slow < low) low = best[j] + slow;
    }
    best[i] = low + c;
  }
  return best[n];
}

console.log(leastMinutes(data.slice(3), data[1], data[2]));
