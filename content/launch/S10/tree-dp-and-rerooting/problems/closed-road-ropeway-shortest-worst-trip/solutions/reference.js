const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Keeps the largest `size` pairs [value, child] of list, from large to small.
function offer(list, size, value, child) {
  list.push([value, child]);
  list.sort((a, b) => b[0] - a[0]);
  if (list.length > size) list.pop();
}

// Road i joins u[i] and v[i]. Return n - 1 answers, one for each road.
function worstTrips(n, u, v) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    adj[u[i]].push(v[i]);
    adj[v[i]].push(u[i]);
  }
  const parent = new Int32Array(n + 1);
  const order = [1];
  for (let at = 0; at < order.length; at++) {
    const x = order[at];
    for (const y of adj[x])
      if (y !== parent[x]) {
        parent[y] = x;
        order.push(y);
      }
  }
  const arm = Array.from({ length: n + 1 }, () => [[0, 0], [0, 0], [0, 0]]);
  const inner = Array.from({ length: n + 1 }, () => [[0, 0], [0, 0]]);
  const longIn = new Int32Array(n + 1);
  for (let at = n - 1; at >= 1; at--) {
    const c = order[at];
    const p = parent[c];
    longIn[c] = Math.max(inner[c][0][0], arm[c][0][0] + arm[c][1][0]);
    offer(arm[p], 3, arm[c][0][0] + 1, c);
    offer(inner[p], 2, longIn[c], c);
  }
  const upArm = new Int32Array(n + 1);
  const upLong = new Int32Array(n + 1);
  for (let at = 1; at < n; at++) {
    const c = order[at];
    const p = parent[c];
    let first = upArm[p];
    let second = 0;
    for (const [value, child] of arm[p]) {
      if (child === c) continue;
      if (value > first) {
        second = first;
        first = value;
      } else if (value > second) {
        second = value;
      }
    }
    upArm[c] = first + 1;
    const other = inner[p][0][1] !== c ? inner[p][0][0] : inner[p][1][0];
    upLong[c] = Math.max(upLong[p], other, first + second);
  }
  const answer = [];
  for (let i = 0; i < n - 1; i++) {
    const c = parent[u[i]] === v[i] ? u[i] : v[i];
    const one = longIn[c];
    const two = upLong[c];
    answer.push(Math.max(one, two, ((one + 1) >> 1) + ((two + 1) >> 1) + 1));
  }
  return answer;
}

const n = data[0];
const u = [];
const v = [];
for (let at = 1; at + 1 < data.length; at += 2) {
  u.push(data[at]);
  v.push(data[at + 1]);
}
console.log(worstTrips(n, u, v).join(" "));
