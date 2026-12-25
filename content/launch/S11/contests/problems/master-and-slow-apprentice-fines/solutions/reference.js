const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Order i takes the master t[i] minutes and the apprentice k*t[i]; fine w[i] a minute.
function smallestFine(n, k, t, w) {
  const order = [...Array(n).keys()].sort((a, b) => t[a] * w[b] - t[b] * w[a]);
  let dp = [0];
  let total = 0;
  for (const i of order) {
    const need = t[i];
    const fine = w[i];
    const nxt = new Array(total + need + 1).fill(Infinity);
    for (let x = 0; x <= total; x++) {
      if (dp[x] === Infinity) continue;
      nxt[x + need] = Math.min(nxt[x + need], dp[x] + fine * (x + need));
      nxt[x] = Math.min(nxt[x], dp[x] + fine * k * (total - x + need));
    }
    dp = nxt;
    total += need;
  }
  let best = Infinity;
  for (const value of dp) best = Math.min(best, value);
  return best;
}

const n = data[0];
const k = data[1];
const t = [];
const w = [];
for (let i = 0; i < n; i++) {
  t.push(data[2 + 2 * i]);
  w.push(data[3 + 2 * i]);
}
console.log(String(smallestFine(n, k, t, w)));
