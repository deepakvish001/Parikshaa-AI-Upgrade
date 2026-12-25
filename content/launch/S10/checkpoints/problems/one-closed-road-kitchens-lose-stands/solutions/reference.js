const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// road i + 1 joins u[i] and v[i]; kind[j - 1] is junction j. Return [road, pairs].
function worstRoad(n, kind, u, v) {
  const m = u.length;
  const head = new Int32Array(n + 1).fill(-1), nxt = new Int32Array(2 * m), to = new Int32Array(2 * m);
  let used = 0;
  for (let i = 0; i < m; i++) {
    to[used] = v[i]; nxt[used] = head[u[i]]; head[u[i]] = used++;
    to[used] = u[i]; nxt[used] = head[v[i]]; head[v[i]] = used++;
  }
  let allK = 0, allS = 0;
  const order = new Int32Array(n + 1), low = new Int32Array(n + 1);
  const ks = new Int32Array(n + 1), ss = new Int32Array(n + 1);
  const came = new Int32Array(n + 1), par = new Int32Array(n + 1);
  for (let j = 1; j <= n; j++) {
    ks[j] = kind[j - 1] === "K" ? 1 : 0;
    ss[j] = kind[j - 1] === "S" ? 1 : 0;
    allK += ks[j];
    allS += ss[j];
  }
  let clock = 1, road = 0, best = 0;
  order[1] = low[1] = 1;
  const stack = [1];
  while (stack.length) {
    const x = stack[stack.length - 1];
    const e = head[x];
    if (e >= 0) {
      head[x] = nxt[e];
      const y = to[e], i = (e >> 1) + 1;
      if (i === came[x]) continue;
      if (order[y]) low[x] = Math.min(low[x], order[y]);
      else {
        order[y] = low[y] = ++clock;
        came[y] = i;
        par[y] = x;
        stack.push(y);
      }
      continue;
    }
    stack.pop();
    if (stack.length) {
      const p = par[x];
      low[p] = Math.min(low[p], low[x]);
      ks[p] += ks[x];
      ss[p] += ss[x];
      let pairs = 0;
      if (low[x] > order[p]) pairs = ks[x] * (allS - ss[x]) + (allK - ks[x]) * ss[x];
      if (pairs > best || (pairs === best && pairs > 0 && came[x] < road)) {
        best = pairs;
        road = came[x];
      }
    }
  }
  return [road, best];
}

const n = Number(data[0]), m = Number(data[1]);
const u = [], v = [];
for (let i = 0; i < m; i++) {
  u.push(Number(data[3 + 2 * i]));
  v.push(Number(data[4 + 2 * i]));
}
console.log(worstRoad(n, data[2], u, v).join(" "));
