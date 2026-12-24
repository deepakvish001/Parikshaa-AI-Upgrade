const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestLeft(a) {
  const n = a.length;
  const clear = Array.from({ length: n + 1 }, () => new Uint8Array(n + 1));
  for (let i = 0; i <= n; i++) clear[i][i] = 1;
  for (let i = n - 2; i >= 0; i--) {
    for (let end = i + 2; end <= n; end += 2) {
      for (let k = i + 1; k < end; k += 2) {
        if (Math.abs(a[i] - a[k]) <= 1 && clear[i + 1][k] && clear[k + 1][end]) {
          clear[i][end] = 1;
          break;
        }
      }
    }
  }
  const left = new Array(n + 1).fill(0);
  for (let end = 1; end <= n; end++) {
    let low = left[end - 1] + 1;
    for (let start = end - 2; start >= 0; start -= 2) if (clear[start][end]) low = Math.min(low, left[start]);
    left[end] = low;
  }
  return left[n];
}

console.log(fewestLeft(data.slice(1)));
