const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestStock(a, w) {
  const n = a.length;
  const possible = (T) => {
    let carry = 0;
    for (let i = 0; i + 1 < n; i++) {
      const have = a[i] + carry - T;
      if (have >= 0) carry = have > w[i] ? have - w[i] : 0;
      else carry = have - w[i];
    }
    return a[n - 1] + carry >= T;
  };
  let low = 0;
  let high = a.reduce((x, y) => Math.max(x, y), 0);
  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2);
    if (possible(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

const n = data[0];
console.log(String(bestStock(data.slice(1, n + 1), data.slice(n + 1, 2 * n))));
