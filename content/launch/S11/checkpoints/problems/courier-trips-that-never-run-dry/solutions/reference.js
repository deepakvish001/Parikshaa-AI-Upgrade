const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// road i joins u[i] and v[i] with money effect w[i]. Return the number of possible ordered trips.
function countTrips(n, K, u, v, w) {
  const head = new Int32Array(n + 1).fill(-1), next = new Int32Array(2 * n), to = new Int32Array(2 * n);
  const cost = new Float64Array(2 * n), gone = new Uint8Array(n + 1);
  const size = new Int32Array(n + 1), up = new Int32Array(n + 1), order = new Int32Array(n + 1);
  let edges = 0;
  const join = (a, b, c) => {
    to[edges] = b;
    cost[edges] = c;
    next[edges] = head[a];
    head[a] = edges++;
  };
  for (let i = 0; i < u.length; i++) {
    join(u[i], v[i], w[i]);
    join(v[i], u[i], w[i]);
  }
  const findCentroid = (start) => {
    let count = 1;
    order[0] = start;
    up[start] = 0;
    for (let i = 0; i < count; i++) {
      const x = order[i];
      for (let e = head[x]; e >= 0; e = next[e])
        if (to[e] !== up[x] && !gone[to[e]]) {
          up[to[e]] = x;
          order[count++] = to[e];
        }
    }
    for (let i = 0; i < count; i++) size[order[i]] = 1;
    for (let i = count - 1; i >= 0; i--) {
      const x = order[i];
      if (2 * size[x] >= count) return x;
      size[up[x]] += size[x];
    }
    return start;
  };
  const meet = (have, h, need, m) => {
    have.subarray(0, h).sort();
    need.subarray(0, m).sort();
    let total = 0, at = 0;
    for (let i = 0; i < h; i++) {
      while (at < m && need[at] <= have[i]) at++;
      total += at;
    }
    return total;
  };
  const allHave = new Float64Array(n + 1), allNeed = new Float64Array(n + 1);
  const have = new Float64Array(n + 1), need = new Float64Array(n + 1);
  const node = new Int32Array(n + 1), parent = new Int32Array(n + 1);
  const sum = new Float64Array(n + 1), toC = new Float64Array(n + 1), fromC = new Float64Array(n + 1);
  let answer = 0;
  const waiting = [1];
  while (waiting.length) {
    const c = findCentroid(waiting.pop());
    gone[c] = 1;
    let allH = 1, allM = 1;
    allHave[0] = K;
    allNeed[0] = 0;
    for (let e = head[c]; e >= 0; e = next[e]) {
      const first = to[e];
      if (gone[first]) continue;
      waiting.push(first);
      let h = 0, m = 0, top = 1;
      node[0] = first;
      parent[0] = c;
      sum[0] = cost[e];
      toC[0] = Math.max(0, -cost[e]);
      fromC[0] = toC[0];
      while (top > 0) {
        top--;
        const x = node[top], p = parent[top], total = sum[top], a = toC[top], b = fromC[top];
        if (a <= K) have[h++] = K + total;
        need[m++] = b;
        for (let f = head[x]; f >= 0; f = next[f]) {
          const y = to[f];
          if (y !== p && !gone[y]) {
            const s = total + cost[f];
            node[top] = y;
            parent[top] = x;
            sum[top] = s;
            toC[top] = Math.max(0, a - cost[f]);
            fromC[top] = Math.max(b, -s);
            top++;
          }
        }
      }
      allHave.set(have.subarray(0, h), allH);
      allNeed.set(need.subarray(0, m), allM);
      allH += h;
      allM += m;
      answer -= meet(have, h, need, m);
    }
    answer += meet(allHave, allH, allNeed, allM) - 1;
  }
  return answer;
}

const [n, K] = data;
const u = [], v = [], w = [];
for (let i = 0; i < n - 1; i++) {
  u.push(data[2 + 3 * i]);
  v.push(data[3 + 3 * i]);
  w.push(data[4 + 3 * i]);
}
console.log(String(countTrips(n, K, u, v, w)));
