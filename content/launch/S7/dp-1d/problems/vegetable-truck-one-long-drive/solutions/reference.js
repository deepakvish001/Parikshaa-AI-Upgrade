const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestDrive(fee, k, m) {
  const n = fee.length;
  const big = 1e12;
  const free = new Array(n + 1).fill(big);
  const used = new Array(n + 1).fill(big);
  free[0] = 0;
  const windows = [[free, k], [used, k], [free, m]].map(([v, width]) => ({ v, width, q: new Int32Array(n), head: 0, tail: 0 }));
  for (let i = 1; i <= n; i++) {
    const low = windows.map((w) => {
      while (w.tail > w.head && w.v[w.q[w.tail - 1]] >= w.v[i - 1]) w.tail--;
      w.q[w.tail++] = i - 1;
      if (w.q[w.head] < i - w.width) w.head++;
      return w.v[w.q[w.head]];
    });
    if (fee[i - 1] >= 0) {
      free[i] = Math.min(big, low[0] + fee[i - 1]);
      used[i] = Math.min(big, Math.min(low[1], low[2]) + fee[i - 1]);
    }
  }
  const result = Math.min(free[n], used[n]);
  return result >= big ? -1 : result;
}

console.log(cheapestDrive(data.slice(3), data[1], data[2]));
