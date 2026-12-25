const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// nxt[i] is the tower after i (nxt[0] is unused). queries holds [a, b, w].
function meetingMinutes(n, nxt, queries) {
  const up = [Int32Array.from(nxt)];
  for (let l = 1; l < 17; l++) up.push(up[l - 1].map((x) => up[l - 1][x]));
  const make = () => new Int32Array(n + 2);
  const tail = make(), loopId = make(), pos = make(), entry = make(), size = make(), state = make();
  let loops = 0;
  for (let start = 1; start <= n; start++) {
    const path = [];
    let x = start;
    while (!state[x]) {
      state[x] = 1;
      path.push(x);
      x = nxt[x];
    }
    if (state[x] === 1) {
      const from = path.indexOf(x);
      loops++;
      for (let i = from; i < path.length; i++) {
        const v = path[i];
        loopId[v] = loops;
        pos[v] = i - from;
        entry[v] = v;
        state[v] = 2;
      }
      size[loops] = path.length - from;
      path.length = from;
    }
    for (let i = path.length - 1; i >= 0; i--) {
      const v = path[i], y = nxt[v];
      tail[v] = tail[y] + 1;
      loopId[v] = loopId[y];
      entry[v] = entry[y];
      state[v] = 2;
    }
  }
  const jump = (x, k) => {
    if (k > tail[x]) k = tail[x] + ((k - tail[x]) % size[loopId[x]]);
    for (let level = 0; k; level++, k >>= 1) if (k & 1) x = up[level][x];
    return x;
  };
  return queries.map(([a, b, w]) => {
    let first = -1;
    if (loopId[a] === loopId[b]) {
      if (tail[b]) {
        if (tail[a] >= tail[b] && jump(a, tail[a] - tail[b]) === b) first = tail[a] - tail[b];
      } else {
        const len = size[loopId[a]];
        first = tail[a] + ((pos[b] - pos[entry[a]] + len) % len);
      }
    }
    if (first >= 0 && first <= w) return first;
    let x = jump(a, w), y = b;
    if (loopId[x] !== loopId[y] || jump(x, n) !== jump(y, n)) return -1;
    if (x === y) return w;
    let t = w;
    for (let l = 15; l >= 0; l--)
      if (up[l][x] !== up[l][y]) {
        x = up[l][x];
        y = up[l][y];
        t += 1 << l;
      }
    return t + 1;
  });
}

const [n, q] = data;
const nxt = [0, ...data.slice(2, 2 + n)];
const queries = [];
for (let i = 0, at = 2 + n; i < q; i++, at += 3) queries.push([data[at], data[at + 1], data[at + 2]]);
console.log(meetingMinutes(n, nxt, queries).join("\n"));
