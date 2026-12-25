const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total of exactly k firings. It is called only when they fit.
function bestFirings(v, k, lo, hi, c) {
  const n = v.length;
  const prefix = new Float64Array(n + 1);
  let limit = 1;
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = prefix[i] + v[i];
    limit += Math.abs(v[i]);
  }
  const best = new Float64Array(n + 1);
  const used = new Int32Array(n + 1);
  const key = new Float64Array(n + 1);
  const keyUsed = new Int32Array(n + 1);
  const window = new Int32Array(n + 1);
  const run = (price) => {
    let head = 0;
    let tail = 0;
    for (let i = 1; i <= n; i++) {
      let top = best[i - 1];
      let count = used[i - 1];
      const s = i - lo;
      if (s >= 0) {
        const from = s > c ? s - c : 0;
        key[s] = best[from] - prefix[s];
        keyUsed[s] = used[from];
        while (tail > head) {
          const t = window[tail - 1];
          if (key[t] > key[s] || (key[t] === key[s] && keyUsed[t] > keyUsed[s])) break;
          tail--;
        }
        window[tail++] = s;
      }
      if (tail > head && window[head] < i - hi) head++;
      if (tail > head) {
        const t = window[head];
        const value = key[t] + prefix[i] - price;
        if (value > top || (value === top && keyUsed[t] + 1 > count)) {
          top = value;
          count = keyUsed[t] + 1;
        }
      }
      best[i] = top;
      used[i] = count;
    }
  };
  let low = -limit;
  let high = limit;
  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2);
    run(mid);
    if (used[n] >= k) low = mid;
    else high = mid - 1;
  }
  run(low);
  return best[n] + low * k;
}

function main() {
  const [n, k, lo, hi, c] = data;
  if (k * lo + (k - 1) * c > n) console.log("impossible");
  else console.log(String(bestFirings(data.slice(5), k, lo, hi, c)));
}
main();
