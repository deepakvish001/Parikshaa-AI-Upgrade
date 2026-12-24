const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// fort holds the rows. Return the largest gap of a walk of at most s steps, or -1.
function bestGap(fort, s) {
  const r = fort.length;
  const c = fort[0].length;
  const n = r * c;
  const grid = fort.join("");
  const near = (u, k) => {
    if (k === 0) return u >= c ? u - c : -1;
    if (k === 1) return u + c < n ? u + c : -1;
    if (k === 2) return u % c > 0 ? u - 1 : -1;
    return (u % c) + 1 < c ? u + 1 : -1;
  };
  const gap = new Int32Array(n).fill(-1);
  const queue = [];
  for (let u = 0; u < n; u++)
    if (grid[u] === "G") {
      gap[u] = 0;
      queue.push(u);
    }
  for (let h = 0; h < queue.length; h++) {
    const u = queue[h];
    for (let k = 0; k < 4; k++) {
      const v = near(u, k);
      if (v >= 0 && gap[v] < 0) {
        gap[v] = gap[u] + 1;
        queue.push(v);
      }
    }
  }
  const fits = (g) => {
    if (gap[0] < g) return false;
    const d = new Int32Array(n).fill(-1);
    const todo = [0];
    d[0] = 0;
    for (let h = 0; h < todo.length; h++) {
      const u = todo[h];
      for (let k = 0; k < 4; k++) {
        const v = near(u, k);
        if (v >= 0 && d[v] < 0 && gap[v] >= g && grid[v] !== "#") {
          d[v] = d[u] + 1;
          todo.push(v);
        }
      }
    }
    return d[n - 1] >= 0 && d[n - 1] <= s;
  };
  let low = -1;
  let high = r + c;
  while (high - low > 1) {
    const mid = Math.floor((low + high) / 2);
    if (fits(mid)) low = mid;
    else high = mid;
  }
  return low;
}

const rows = Number(data[0]);
console.log(bestGap(data.slice(3, 3 + rows), Number(data[2])));
