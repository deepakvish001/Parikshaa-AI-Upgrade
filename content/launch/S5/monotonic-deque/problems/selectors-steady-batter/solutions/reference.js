const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// mins[j] = the lowest score in matches j .. j + k - 1 (0-based).
// The deque is an Int32Array with head and tail: indices whose scores rise from front to back.
function windowMins(s, k) {
  const n = s.length;
  const mins = [];
  const dq = new Int32Array(n);
  let head = 0;
  let tail = 0;
  for (let i = 0; i < n; i++) {
    while (tail > head && s[dq[tail - 1]] >= s[i]) tail--; // never the lowest again
    dq[tail++] = i;
    if (dq[head] <= i - k) head++; // the front match has left the window
    if (i >= k - 1) mins.push(s[dq[head]]);
  }
  return mins;
}

const n = data[0];
const k = data[1];
const s = data.slice(2, 2 + n);
const mins = windowMins(s, k);
let best = -1;
let start = 0;
for (let j = 0; j < mins.length; j++) {
  if (mins[j] > best) {
    // strict: on a tie the earlier stretch stays
    best = mins[j];
    start = j;
  }
}
console.log(best + " " + (start + 1));
