const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[0..n-1] is the water of each field around the ring. Return the least total wear.
function leastWear(n, k, c) {
  const pre = new Float64Array(2 * n + 1);
  for (let i = 0; i < 2 * n; i++) pre[i + 1] = pre[i] + c[i % n];
  let answer = Infinity;
  const solve = (start, low, high) => {
    const picks = [];
    const from = [];
    let prv = [0];
    let base = start;
    let cur, pk, firstAt;
    const layer = (lo, hi, a, b) => {
      if (lo > hi) return;
      const mid = (lo + hi) >> 1;
      let cut = a;
      let best = -1;
      for (let j = a; j <= b && j < mid; j++) {
          const value = prv[j - base] + (pre[mid] - pre[j]) * (pre[mid] - pre[j]);
          if (best < 0 || value < best) { best = value; cut = j; }
      }
cur[mid - firstAt] = best;
      pk[mid - firstAt] = cut;
      layer(lo, mid - 1, a, cut);
      layer(mid + 1, hi, cut, b);
    };
    for (let gate = 1; gate <= k; gate++) {
      const first = gate === k ? start + n : Math.max(low[gate], start + gate);
      const last = gate === k ? start + n : Math.min(high[gate], start + n - k + gate);
      cur = new Float64Array(last - first + 1);
      pk = new Int32Array(last - first + 1);
      firstAt = first;
      layer(first, last, base, base + prv.length - 1);
      picks[gate] = pk;
      from[gate] = first;
      prv = cur;
      base = first;
    }
    answer = Math.min(answer, prv[0]);
    const cuts = new Array(k + 1).fill(start);
    let at = start + n;
    cuts[k] = at;
    for (let gate = k; gate > 1; gate--) {
      at = picks[gate][at - from[gate]];
      cuts[gate - 1] = at;
    }
    return cuts;
  };
  const between = (s, t, low, high) => {
    if (t - s < 2) return;
    const mid = (s + t) >> 1;
    const cuts = solve(mid, low, high);
    between(s, mid, low, cuts);
    between(mid, t, cuts, high);
  };
  const none = new Array(k + 1).fill(0);
  const all = new Array(k + 1).fill(2 * n);
  const zero = solve(0, none, all);
  if (k > 1) {
    const other = solve(zero[1], none, all);
    between(0, zero[1], zero, other);
  }
  return answer;
}

console.log(leastWear(data[0], data[1], data.slice(2)));
