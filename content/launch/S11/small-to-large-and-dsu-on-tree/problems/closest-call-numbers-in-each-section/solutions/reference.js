const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and num[i] are for sections 1..n (index 0 unused). Return [d, k] for each of 1..n.
function closestPairs(n, parent, num) {
  const bag = [];
  for (let v = 0; v <= n; v++) bag.push({ at: new Int32Array(1), size: 0, gap: Infinity, times: 0 });
  const answer = new Array(n);
  const look = (s, g) => {
    if (g < s.gap) {
      s.gap = g;
      s.times = 1;
    } else if (g === s.gap) {
      s.times++;
    }
  };
  const pour = (s, x) => {
    let lo = 0;
    let hi = s.size;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (s.at[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    if (lo < s.size) look(s, s.at[lo] - x);
    if (lo > 0) look(s, x - s.at[lo - 1]);
    if (s.size === s.at.length) {
      const wider = new Int32Array(s.size * 2 + 1);
      wider.set(s.at);
      s.at = wider;
    }
    s.at.copyWithin(lo + 1, lo, s.size);
    s.at[lo] = x;
    s.size++;
  };
  for (let v = n; v >= 1; v--) {
    pour(bag[v], num[v]);
    answer[v - 1] = bag[v].times ? [bag[v].gap, bag[v].times] : [0, 0];
    if (v === 1) break;
    const p = parent[v];
    if (bag[v].size > bag[p].size) [bag[v], bag[p]] = [bag[p], bag[v]];
    const small = bag[v];
    for (let i = 0; i < small.size; i++) pour(bag[p], small.at[i]);
    bag[v] = null;
  }
  return answer;
}

const n = data[0];
const parent = [0, 0, ...data.slice(1, n)];
const num = [0, ...data.slice(n)];
console.log(closestPairs(n, parent, num).map((a) => a.join(" ")).join("\n"));
