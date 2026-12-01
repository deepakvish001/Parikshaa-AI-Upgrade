const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// best[i] = a[i] + max(0, max over j in i-k .. i-1 of best[j] - c*(i - j)). Since
// best[j] - c*(i - j) = (best[j] + c*j) - c*i, the best j has the largest key best[j] + c*j:
// a sliding window maximum, kept in an int[] deque of indices with falling keys.
// Keys stay below 2^53 (about 2 * 10^10), so Numbers are exact.
function bestWalk(a, k, c) {
  const n = a.length;
  const best = new Float64Array(n);
  const dq = new Int32Array(n);
  let head = 0;
  let tail = 0;
  let ans = -Infinity;
  for (let i = 0; i < n; i++) {
    while (tail > head && dq[head] < i - k) head++; // more than k stalls back
    let carry = 0;
    if (tail > head) carry = Math.max(0, best[dq[head]] + c * dq[head] - c * i);
    best[i] = a[i] + carry;
    if (best[i] > ans) ans = best[i];
    const key = best[i] + c * i;
    while (tail > head && best[dq[tail - 1]] + c * dq[tail - 1] <= key) tail--; // never better again
    dq[tail++] = i;
  }
  return ans;
}

const n = Number(data[0]);
const k = Number(data[1]);
const c = Number(data[2]);
const a = data.slice(3, 3 + n).map(Number);
process.stdout.write(String(bestWalk(a, k, c)) + "\n");
