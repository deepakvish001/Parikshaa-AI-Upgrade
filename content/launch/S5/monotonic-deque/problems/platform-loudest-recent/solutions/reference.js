const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Announcement i happens at t[i] = g[0] + ... + g[i]. For each i, the loudest j <= i with
// t[i] - t[j] <= w. Deque of indices whose loudness falls from front to back.
function loudestRecent(g, v, w) {
  const n = v.length;
  const t = new Array(n);
  let now = 0;
  for (let i = 0; i < n; i++) {
    now += g[i];
    t[i] = now;
  }
  const dq = new Int32Array(n); // int[] deque: dq[head .. tail - 1]
  let head = 0;
  let tail = 0;
  const res = new Array(n);
  for (let i = 0; i < n; i++) {
    while (tail > head && v[dq[tail - 1]] <= v[i]) tail--; // older and not louder: useless
    dq[tail++] = i;
    while (t[i] - t[dq[head]] > w) head++; // more than w seconds ago; may remove many at once
    res[i] = v[dq[head]];
  }
  return res;
}

const n = Number(data[0]);
const w = Number(data[1]);
const g = data.slice(2, 2 + n).map(Number);
const v = data.slice(2 + n, 2 + 2 * n).map(Number);
process.stdout.write(loudestRecent(g, v, w).join("\n") + "\n");
