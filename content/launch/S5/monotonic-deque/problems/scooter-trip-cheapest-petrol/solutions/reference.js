const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// The litre burnt on the km from t to t + 1 can be bought at any pump t - k + 1 .. t (the tank holds
// k litres), and at no other pump. So the cheapest trip pays, for every km t, the lowest price in that
// window. The deque is an Int32Array with head and tail: pumps whose prices rise from front to back.
// The total stays below 10^10, far under 2^53, so plain numbers are exact.
function cheapestTrip(c, k) {
  const n = c.length;
  const dq = new Int32Array(n);
  let head = 0;
  let tail = 0;
  let total = 0;
  for (let t = 0; t < n; t++) {
    while (tail > head && c[dq[tail - 1]] >= c[t]) tail--;
    dq[tail++] = t;
    if (dq[head] <= t - k) head++; // that pump is more than a full tank behind
    total += c[dq[head]];
  }
  return total;
}

const n = data[0];
const k = data[1];
console.log(String(cheapestTrip(data.slice(2, 2 + n), k)));
