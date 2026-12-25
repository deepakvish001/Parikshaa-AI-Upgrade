const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lanes[i] = [u, v, l, r]. Return an array of answers for workshops 1..n.
function reachDays(n, days, lanes) {
  const tree = Array.from({ length: 4 * days }, () => []);
  const put = (node, lo, hi, lane) => {
    if (lane[3] < lo || hi < lane[2]) return;
    if (lane[2] <= lo && hi <= lane[3]) {
      tree[node].push(lane);
      return;
    }
    const mid = (lo + hi) >> 1;
    put(2 * node, lo, mid, lane);
    put(2 * node + 1, mid + 1, hi, lane);
  };
  for (const lane of lanes) put(1, 1, days, lane);
  const up = Int32Array.from({ length: n + 1 }, (_, i) => i);
  const members = new Int32Array(n + 1).fill(1);
  const credit = new Int32Array(n + 1);
  const joined = [];
  const root = (x) => {
    while (up[x] !== x) x = up[x];
    return x;
  };
  const walk = (node, lo, hi) => {
    const mark = joined.length;
    for (const [u, v] of tree[node]) {
      let a = root(u);
      let b = root(v);
      if (a === b) continue;
      if (members[a] < members[b]) [a, b] = [b, a];
      credit[b] -= credit[a];
      up[b] = a;
      members[a] += members[b];
      joined.push(b);
    }
    if (lo === hi) {
      credit[root(1)]++;
    } else {
      const mid = (lo + hi) >> 1;
      walk(2 * node, lo, mid);
      walk(2 * node + 1, mid + 1, hi);
    }
    while (joined.length > mark) {
      const b = joined.pop();
      const a = up[b];
      credit[b] += credit[a];
      members[a] -= members[b];
      up[b] = b;
    }
  };
  walk(1, 1, days);
  return Array.from(credit.subarray(1));
}

const [n, m, days] = data;
const lanes = [];
for (let i = 0; i < m; i++) lanes.push(data.slice(3 + 4 * i, 7 + 4 * i));
console.log(reachDays(n, days, lanes).join(" "));
