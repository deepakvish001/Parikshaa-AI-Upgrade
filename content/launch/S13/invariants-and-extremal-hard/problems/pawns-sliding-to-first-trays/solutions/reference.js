const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[i] is the number of pawns in tray i + 1. Return the number of seconds.
function secondsToRest(s, c) {
  const n = c.length;
  const all = c.reduce((x, y) => x + y, 0);
  const left = [], right = [], needLeft = [], needRight = [];
  let room = 0, have = 0;
  for (let i = 0; i < n; i++) {
    const goal = Math.min(room, all - have);
    left.push(room - i);
    right.push(i - have);
    needLeft.push(left[i] - goal);
    needRight.push(right[i] - goal);
    room += s - c[i];
    have += c[i];
  }
  // the walk from gate i to gate j is late at time t when need[i] + t < value[j]
  const window = new Int32Array(n + 1);
  const late = (t, value, need, from, to, step) => {
    let head = 0, tail = 0;
    for (let i = from; i !== to; i += step) {
      while (tail > head && value[window[tail - 1]] <= value[i]) tail--;
      window[tail++] = i;
      if ((i - window[head]) * step > t) head++;
      if (value[window[head]] > need[i] + t) return true;
    }
    return false;
  };
  let far = 0, top = -Infinity;
  for (let i = 1; i < n; i++) {
    top = Math.max(top, left[i]);
    far = Math.max(far, top - needLeft[i]);
  }
  top = -Infinity;
  for (let i = n - 1; i > 0; i--) {
    top = Math.max(top, right[i]);
    far = Math.max(far, top - needRight[i]);
  }
  if (far >= n) return far;
  let low = 0, high = far;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (late(mid, left, needLeft, 1, n, 1) || late(mid, right, needRight, n - 1, 0, -1)) low = mid + 1;
    else high = mid;
  }
  return low;
}

const [n, s] = data;
console.log(String(secondsToRest(s, data.slice(2, 2 + n))));
