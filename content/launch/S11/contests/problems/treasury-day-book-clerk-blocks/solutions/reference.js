const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest total number of stretches with sum t that lie inside one of k blocks.
function fewestInquiries(n, k, t, a) {
  const total = [0];
  for (let i = 0; i < n; i++) total.push(total[i] + a[i]);
  const number = new Map();
  for (const v of total) if (!number.has(v)) number.set(v, number.size);
  const spare = number.size;
  const id = (v) => (number.has(v) ? number.get(v) : spare);
  const own = Int32Array.from(total, id);
  const down = Int32Array.from(total, (v) => id(v - t));
  const up = Int32Array.from(total, (v) => id(v + t));
  const have = new Int32Array(spare + 1);
  let left = 0;
  let right = 0;
  let cost = 0;
  let best = new Array(n + 1).fill(Infinity);
  best[0] = 0;
  for (let m = 1; m <= k; m++) {
    const nxt = new Array(n + 1).fill(Infinity);
    const todo = [[m, n, m - 1, n - 1]];
    while (todo.length) {
      const [lo, hi, from, to] = todo.pop();
      const mid = (lo + hi) >> 1;
      const last = Math.min(to, mid - 1);
      while (left > from) {
        left--;
        cost += have[up[left]];
        have[own[left]]++;
      }
      while (right < mid + 1) {
        cost += have[down[right]];
        have[own[right]]++;
        right++;
      }
      while (right > mid + 1) {
        right--;
        have[own[right]]--;
        cost -= have[down[right]];
      }
      while (left < from) {
        have[own[left]]--;
        cost -= have[up[left]];
        left++;
      }
      let value = Infinity;
      let cut = from;
      for (let i = from; i <= last; i++) {
        const here = best[i] + cost;
        if (here < value) {
          value = here;
          cut = i;
        }
        have[own[left]]--;
        cost -= have[up[left]];
        left++;
      }
      nxt[mid] = value;
      if (lo < mid) todo.push([lo, mid - 1, from, cut]);
      if (mid < hi) todo.push([mid + 1, hi, cut, to]);
    }
    best = nxt;
  }
  return best[n];
}

const [n, k, t] = data;
console.log(String(fewestInquiries(n, k, t, data.slice(3, 3 + n))));
