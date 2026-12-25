const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fits(n, d, have, room) {
  const width = n - 2 * d - 1;
  if (width <= 0) return true;
  const value = new Array(3 * n + 1), at = new Int32Array(3 * n + 1);
  let head = 0, tail = 0;
  for (let r = n; r < 2 * n + width - 1; r++) {
    if (r < 2 * n) {
      const start = have[r] - room[r - d];
      while (tail > head && value[tail - 1] >= start) tail--;
      value[tail] = start;
      at[tail++] = r;
    }
    while (at[head] <= r - width) head++;
    if (have[r + 1] - room[r + d + 1] - value[head] > 0) return false;
  }
  return true;
}

function shortestWalk(n, scouts, beds) {
  const have = new Array(3 * n + 1).fill(0), room = new Array(3 * n + 1).fill(0);
  for (let i = 0; i < 3 * n; i++) {
    have[i + 1] = have[i] + scouts[i % n];
    room[i + 1] = room[i] + beds[i % n];
  }
  if (have[n] > room[n]) return -1;
  let low = 0, high = n >> 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (fits(n, mid, have, room)) high = mid;
    else low = mid + 1;
  }
  return low;
}

const n = data[0];
console.log(shortestWalk(n, data.slice(1, n + 1), data.slice(n + 1)));
