const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a is the row of patrol sizes. Return [fewest patrols, largest possible patrol].
function fewestPatrols(a) {
  const n = a.length;
  const total = [0];
  for (const x of a) total.push(total[total.length - 1] + x);
  const can = Array.from({ length: n }, () => new Uint8Array(n));
  let largest = Math.max(...a);
  for (let i = n - 1; i >= 0; i--) {
    can[i][i] = 1;
    let k = i;
    for (let j = i + 1; j < n; j++) {
      const whole = total[j + 1] - total[i];
      while (3 * (total[k + 1] - total[i]) < whole) k++;
      for (let m = k; m < j && 3 * (total[m + 1] - total[i]) <= 2 * whole; m++) {
        if (can[i][m] && can[m + 1][j]) {
          can[i][j] = 1;
          largest = Math.max(largest, whole);
          break;
        }
      }
    }
  }
  const best = [0];
  for (let j = 0; j < n; j++) {
    let low = n + 1;
    for (let i = 0; i <= j; i++) if (can[i][j]) low = Math.min(low, best[i] + 1);
    best.push(low);
  }
  return [best[n], largest];
}

console.log(fewestPatrols(data.slice(1)).join(" "));
