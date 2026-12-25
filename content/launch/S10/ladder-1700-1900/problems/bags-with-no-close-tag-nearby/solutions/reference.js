const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// position (from 1) of the latest earlier look-alike of each bag, 0 if none
function nearestBefore(w, D) {
  const keys = [...new Set(w)].sort((a, b) => a - b);
  const lowest = (x) => {
    let low = 0;
    let high = keys.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (keys[mid] < x) low = mid + 1;
      else high = mid;
    }
    return low;
  };
  let size = 1;
  while (size < keys.length) size *= 2;
  const tree = new Int32Array(2 * size);
  return w.map((x, i) => {
    let a = size + lowest(x - D);
    let b = size + lowest(x + D + 1);
    let best = 0;
    for (; a < b; a >>= 1, b >>= 1) {
      if (a & 1) best = Math.max(best, tree[a++]);
      if (b & 1) best = Math.max(best, tree[--b]);
    }
    for (let node = size + lowest(x); node > 0; node >>= 1) tree[node] = i + 1;
    return best;
  });
}

function countClear(w, D, queries) {
  const n = w.length;
  const left = nearestBefore(w, D);
  const back = nearestBefore(w.slice().reverse(), D);
  const changes = Array.from({ length: n + 2 }, () => []);
  for (let i = 1; i <= n; i++) {
    const low = left[i - 1] + 1;
    const high = n - back[n - i];
    changes[low].push([i, high, 1]);
    changes[i + 1].push([i, high, -1]);
  }
  const asked = Array.from({ length: n + 1 }, () => []);
  queries.forEach((pair, k) => asked[pair[0]].push(k));
  const tree = new Int32Array(n + 2);
  const answer = new Array(queries.length);
  const add = (at, value) => {
    for (; at <= n; at += at & -at) tree[at] += value;
  };
  for (let l = 1; l <= n; l++) {
    for (const [first, last, sign] of changes[l]) {
      add(first, sign);
      add(last + 1, -sign);
    }
    for (const k of asked[l]) {
      let total = 0;
      for (let at = queries[k][1]; at > 0; at &= at - 1) total += tree[at];
      answer[k] = total;
    }
  }
  return answer;
}

const [n, q, D] = data;
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[3 + n + 2 * k], data[4 + n + 2 * k]]);
console.log(countClear(data.slice(3, 3 + n), D, queries).join("\n"));
