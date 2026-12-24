const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostCoins(n, coin, finish, links) {
  const g = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of links) g[u].push(v);
  const stop = new Uint8Array(n + 1);
  for (const s of finish) stop[s] = 1;
  const index = new Int32Array(n + 1), low = new Int32Array(n + 1), group = new Int32Array(n + 1);
  const at = new Int32Array(n + 1), stk = [1], work = [1], best = [0];
  let clock = 1;
  index[1] = low[1] = 1;
  while (work.length) {
    const x = work[work.length - 1];
    if (at[x] < g[x].length) {
      const y = g[x][at[x]++];
      if (!index[y]) {
        index[y] = low[y] = ++clock;
        stk.push(y);
        work.push(y);
      } else if (!group[y]) low[x] = Math.min(low[x], index[y]);
      continue;
    }
    work.pop();
    if (work.length) {
      const p = work[work.length - 1];
      low[p] = Math.min(low[p], low[x]);
    }
    if (low[x] !== index[x]) continue;
    const gid = best.length, members = [];
    let y;
    do {
      y = stk.pop();
      group[y] = gid;
      members.push(y);
    } while (y !== x);
    let after = -1, own = 0, ends = false;
    for (const a of members) {
      ends = ends || stop[a] === 1;
      own += coin[a - 1];
      for (const b of g[a]) if (group[b] !== gid) after = Math.max(after, best[group[b]]);
    }
    if (ends) after = Math.max(after, 0);
    best.push(after < 0 ? -1 : after + own);
  }
  return best[group[1]];
}

const [n, m, f] = data;
const links = [];
for (let i = 3 + n + f; i < data.length; i += 2) links.push([data[i], data[i + 1]]);
console.log(String(mostCoins(n, data.slice(3, 3 + n), data.slice(3 + n, 3 + n + f), links)));
