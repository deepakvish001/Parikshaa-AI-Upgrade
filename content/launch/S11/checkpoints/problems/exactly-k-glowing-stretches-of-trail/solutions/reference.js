const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// v[0] is enclosure 1. Return the largest sum, or null if k stretches do not fit.
function bestGlow(v, k, a, b) {
  const n = v.length;
  if (k * (a + 1) - 1 > n) return null;
  const pre = new Float64Array(n + 1);
  let sumAbs = 0;
  for (let i = 0; i < n; i++) {
    pre[i + 1] = pre[i] + v[i];
    sumAbs += Math.abs(v[i]);
  }
  const best = new Float64Array(n + 1), used = new Int32Array(n + 1);
  const value = new Float64Array(n + 1), count = new Int32Array(n + 1);
  const window = new Int32Array(n + 1);
  let low = -sumAbs - 1, high = sumAbs + 1, answer = 0;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    let front = 0, back = 0;
    best.fill(0);
    used.fill(0);
    for (let i = a; i <= n; i++) {
      const j = i - a;
      value[j] = (j ? best[j - 1] : 0) - pre[j];
      count[j] = j ? used[j - 1] : 0;
      while (back > front) {
        const t = window[back - 1];
        if (value[t] < value[j] || (value[t] === value[j] && count[t] <= count[j])) back--;
        else break;
      }
      window[back++] = j;
      if (window[front] < i - b) front++;
      const f = window[front];
      const take = value[f] + pre[i] - mid, c = count[f] + 1;
      if (take > best[i - 1] || (take === best[i - 1] && c > used[i - 1])) {
        best[i] = take;
        used[i] = c;
      } else {
        best[i] = best[i - 1];
        used[i] = used[i - 1];
      }
    }
    if (used[n] >= k) {
      answer = best[n] + mid * k;
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return answer;
}

const n = data[0], k = data[1], a = data[2], b = data[3];
const answer = bestGlow(data.slice(4), k, a, b);
console.log(answer === null ? "IMPOSSIBLE" : String(answer));
