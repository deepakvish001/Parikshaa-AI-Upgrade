const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [number of good turns, fewest presses], or [0, -1].
function lanternTurns(n, m, a, b) {
  const da = new Int32Array(n), db = new Int32Array(n), fail = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    da[i] = (a[(i + 1) % n] - a[i] + m) % m;
    db[i] = (b[(i + 1) % n] - b[i] + m) % m;
  }
  for (let i = 1, k = 0; i < n; i++) {
    while (k > 0 && db[i] !== db[k]) k = fail[k - 1];
    if (db[i] === db[k]) k++;
    fail[i] = k;
  }
  let good = 0, best = -1;
  for (let j = 0, k = 0; j < 2 * n - 1; j++) {
    const d = da[j % n];
    while (k > 0 && d !== db[k]) k = fail[k - 1];
    if (d === db[k]) k++;
    if (k === n) {
      const x = (b[0] - a[j - n + 1] + m) % m;
      good++;
      if (best < 0 || x < best) best = x;
      k = fail[k - 1];
    }
  }
  return [good, best];
}

const n = data[0], m = data[1];
const a = data.slice(2, 2 + n), b = data.slice(2 + n, 2 + 2 * n);
console.log(lanternTurns(n, m, a, b).join(" "));
