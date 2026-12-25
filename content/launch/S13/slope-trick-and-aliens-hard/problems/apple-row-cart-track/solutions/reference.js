const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const INF = 1e18; // every real cost stays below 2^53

// Any number of gangs, each costs fee more (all costs doubled). Return the cuts of one best plan.
function cheapest(total, n, fee) {
  const best = new Float64Array(n + 1), high = new Float64Array(n + 1), since = new Float64Array(n + 2);
  const back = new Int32Array(n + 1), hull = new Int32Array(n + 2);
  let head = 0, tail = 1;
  for (let v = 1; v <= n; v++) {
    const x = total[v];
    while (head + 1 < tail && since[head + 1] <= x) head++;
    let u = hull[head];
    back[v] = u;
    best[v] = best[u] + 2 * (x - total[u]) * (x - total[u]) + fee;
    high[v] = best[v] + 2 * x * x;
    let t = 0;
    while (true) {
      u = hull[tail - 1];
      t = Math.ceil((high[v] - high[u]) / (4 * (x - total[u])));
      if (tail - 1 > head && t <= since[tail - 1]) tail--;
      else break;
    }
    hull[tail] = v;
    since[tail++] = t;
  }
  const cuts = [n];
  while (cuts[cuts.length - 1] > 0) cuts.push(back[cuts[cuts.length - 1]]);
  return cuts.reverse();
}

// The cuts of one best plan with exactly k gangs.
function bestPlan(total, n, k) {
  let lo = 0, hi = Math.floor((total[n] * total[n]) / (k - 1)) + 1;
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (cheapest(total, n, 2 * mid + 1).length - 1 <= k) hi = mid;
    else lo = mid + 1;
  }
  const few = cheapest(total, n, 2 * lo + 1);
  if (few.length - 1 === k) return few;
  const many = cheapest(total, n, 2 * lo - 1);
  const extra = many.length - 1 - k;
  let j = 0;
  while (few[j + 1] < many[j + 1 + extra]) j++;
  return few.slice(0, j + 1).concat(many.slice(j + 1 + extra));
}

// rows[s][v - cut[s - 1]]: least cost of s gangs on the first v trees, for v from cut[s - 1] to cut[s + 1]
function nearRows(total, k, cut) {
  const rows = [new Array(cut[1] + 1).fill(INF)];
  rows[0][0] = 0;
  const hull = new Int32Array(cut[k] + 2);
  const high = new Float64Array(cut[k] + 2), since = new Float64Array(cut[k] + 2);
  for (let s = 1; s <= k; s++) {
    const before = rows[s - 1];
    const first = cut[Math.max(s - 2, 0)], lo = cut[s - 1], hi = cut[Math.min(s + 1, k)];
    let head = 0, tail = 0, u = first;
    const row = [];
    for (let v = lo; v <= hi; v++) {
      for (; u < v && u <= cut[s]; u++) {
        if (before[u - first] >= INF) continue;
        const y = before[u - first] + total[u] * total[u];
        let t = 0;
        while (tail > head) {
          t = Math.ceil((y - high[tail - 1]) / (2 * (total[u] - total[hull[tail - 1]])));
          if (tail - 1 > head && t <= since[tail - 1]) tail--;
          else break;
        }
        hull[tail] = u;
        high[tail] = y;
        since[tail++] = t;
      }
      while (head + 1 < tail && since[head + 1] <= total[v]) head++;
      if (head < tail) {
        const kilos = total[v] - total[hull[head]];
        row.push(before[hull[head] - first] + kilos * kilos);
      } else {
        row.push(INF);
      }
    }
    rows.push(row);
  }
  return rows;
}

// Return the least total for a track after tree 1, 2, ..., n - 1.
function trackCosts(n, k, a) {
  const total = [0];
  for (let i = 0; i < n; i++) total.push(total[i] + a[i]);
  const cut = bestPlan(total, n, k);
  const front = nearRows(total, k, cut);
  const turned = total.map((_, i) => total[n] - total[n - i]);
  const back = nearRows(turned, k, cut.map((c) => n - c).reverse());
  const answer = new Array(n + 1).fill(INF);
  for (let s = 1; s < k; s++) {
    for (let v = cut[s - 1]; v <= cut[s + 1]; v++) {
      const cost = front[s][v - cut[s - 1]] + back[k - s][cut[s + 1] - v];
      if (cost < answer[v]) answer[v] = cost;
    }
  }
  return answer.slice(1, n);
}

const n = data[0], k = data[1];
console.log(trackCosts(n, k, data.slice(2, 2 + n)).join(" "));
