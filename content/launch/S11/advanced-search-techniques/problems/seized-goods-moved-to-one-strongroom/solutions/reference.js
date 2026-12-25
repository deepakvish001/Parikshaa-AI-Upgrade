const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [length, start] with posts numbered from 1.
function longestRun(B, x, w, f) {
  const n = x.length;
  const boxes = new Float64Array(n + 1);
  const moment = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) {
    boxes[i + 1] = boxes[i] + w[i];
    moment[i + 1] = moment[i] + w[i] * x[i];
  }
  const before = new Int32Array(n);
  const after = new Int32Array(n);
  for (let i = 0, last = -1; i < n; i++) {
    if (f[i]) last = i;
    before[i] = last;
  }
  for (let i = n - 1, last = -1; i >= 0; i--) {
    if (f[i]) last = i;
    after[i] = last;
  }
  const cost = (l, r, k) => {
    const m = Math.min(Math.max(k, l - 1), r);
    const left = x[k] * (boxes[m + 1] - boxes[l]) - (moment[m + 1] - moment[l]);
    const right = moment[r + 1] - moment[m + 1] - x[k] * (boxes[r + 1] - boxes[m + 1]);
    return left + right;
  };
  let best = 0;
  let start = 0;
  let l = 0;
  for (let r = 0; r < n; r++) {
    while (l <= r) {
      const half = Math.ceil((boxes[l] + boxes[r + 1]) / 2);
      let a = l + 1;
      let b = r + 1;
      while (a < b) {
        const c = (a + b) >> 1;
        if (boxes[c] < half) a = c + 1;
        else b = c;
      }
      const leftRoom = before[a - 1];
      const rightRoom = after[a - 1];
      if (leftRoom >= 0 && cost(l, r, leftRoom) <= B) break;
      if (rightRoom >= 0 && cost(l, r, rightRoom) <= B) break;
      l++;
    }
    if (r - l + 1 > best) {
      best = r - l + 1;
      start = l + 1;
    }
  }
  return [best, start];
}

const [n, B] = data;
console.log(longestRun(B, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), data.slice(2 + 2 * n)).join(" "));
