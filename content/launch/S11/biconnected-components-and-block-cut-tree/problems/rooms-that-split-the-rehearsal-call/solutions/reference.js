const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function splitRooms(n, m, q, u, v, lists) {
  const head = new Int32Array(n + 1);
  const nxt = new Int32Array(2 * m + 1);
  const to = new Int32Array(2 * m + 1);
  for (let i = 0; i <= n; i++) head[i] = -1;
  for (let i = 0; i < m; i++) {
      let a = u[i];
      let b = v[i];
      to[2 * i] = b; nxt[2 * i] = head[a]; head[a] = 2 * i;
      to[2 * i + 1] = a; nxt[2 * i + 1] = head[b]; head[b] = 2 * i + 1;
  }
  const tin = new Int32Array(n + 1);
  const low = new Int32Array(n + 1);
  const par = new Int32Array(n + 1);
  const pe = new Int32Array(n + 1);
  const it = new Int32Array(n + 1);
  const stk = new Int32Array(n + 1);
  const order = new Int32Array(n + 1);
  let seen = 1;
  let top = 1;
  order[0] = 1; stk[0] = 1; tin[1] = 1; low[1] = 1; pe[1] = -1; par[1] = 1; it[1] = head[1];
  while (top > 0) {
      let x = stk[top - 1];
      let e = it[x];
      if (e >= 0) {
          it[x] = nxt[e];
          let y = to[e];
          if (tin[y] == 0) {
              par[y] = x; pe[y] = e >> 1; it[y] = head[y];
              order[seen] = y; seen++;
              tin[y] = seen; low[y] = seen;
              stk[top] = y; top++;
          } else if ((e >> 1) != pe[x] && tin[y] < low[x]) low[x] = tin[y];
      } else {
          top--;
          if (top > 0 && low[x] < low[par[x]]) low[par[x]] = low[x];
      }
  }
  let V = 2 * n + 1;
  const blk = new Int32Array(n + 1);
  const up = new Int32Array(2 * n + 1);
  const bfs = new Int32Array(2 * n + 1);
  const kids = new Int32Array(n + 1);
  const weight = new Int32Array(2 * n + 1);
  const pre = new Int32Array(2 * n + 1);
  const dep = new Int32Array(2 * n + 1);
  const size = new Int32Array(2 * n + 1);
  const heavy = new Int32Array(2 * n + 1);
  const head_of = new Int32Array(2 * n + 1);
  const pos = new Int32Array(2 * n + 1);
  const nxt_pos = new Int32Array(2 * n + 1);
  const at = new Int32Array(2 * n + 1);
  const keys = new Int32Array(n + 1);
  let count_nodes = 0;
  bfs[count_nodes] = 1; count_nodes++;
  for (let j = 1; j < seen; j++) {
      let x = order[j];
      let p = par[x];
      blk[x] = low[x] >= tin[p] ? x : blk[p];
      if (blk[x] == x) {
          kids[p]++;
          up[n + x] = p;
          bfs[count_nodes] = n + x; count_nodes++;
      }
      up[x] = n + blk[x];
      bfs[count_nodes] = x; count_nodes++;
  }
  for (let x = 1; x <= n; x++) weight[x] = kids[x] >= (x == 1 ? 2 : 1) ? 1 : 0;
  up[1] = 1;
  pre[1] = weight[1];
  for (let j = 1; j < count_nodes; j++) {
      let x = bfs[j];
      let p = up[x];
      dep[x] = dep[p] + 1;
      pre[x] = pre[p] + (x <= n ? weight[x] : 0);
  }
  for (let j = count_nodes - 1; j > 0; j--) {
      let x = bfs[j];
      let p = up[x];
      size[x]++;
      size[p] += size[x];
      if (heavy[p] == 0 || size[x] > size[heavy[p]]) heavy[p] = x;
  }
  head_of[1] = 1;
  nxt_pos[1] = 1;
  at[0] = 1;
  for (let j = 1; j < count_nodes; j++) {
      let x = bfs[j];
      let p = up[x];
      head_of[x] = heavy[p] == x ? head_of[p] : x;
      pos[x] = nxt_pos[p];
      nxt_pos[p] += size[x];
      nxt_pos[x] = pos[x] + 1;
      at[pos[x]] = x;
  }
  const out = new Array(q);
  let from = 0;
  for (let i = 0; i < q; i++) {
      let k = lists[from];
      from++;
      let listed = 0;
      for (let j = 0; j < k; j++) {
          let room = lists[from + j];
          keys[j] = pos[room];
          listed += weight[room];
      }
      from += k;
      keys.subarray(0, k).sort();
      let total = 0;
      let highest = at[keys[0]];
      for (let j = 0; j < k; j++) {
          let x = at[keys[j]];
          let y = at[keys[(j + 1) % k]];
          let both = pre[x] + pre[y];
          while (head_of[x] != head_of[y]) {
              if (dep[head_of[x]] < dep[head_of[y]]) y = up[head_of[y]];
              else x = up[head_of[x]];
          }
          let meet = dep[x] < dep[y] ? x : y;
          total += both - 2 * pre[meet];
          if (dep[meet] < dep[highest]) highest = meet;
      }
      let top_weight = highest <= n ? weight[highest] : 0;
      out[i] = total / 2 + top_weight - listed;
  }
  return out;
}

const n = data[0], m = data[1], q = data[2];
const u = [], v = [];
for (let i = 0; i < m; i++) { u.push(data[3 + 2 * i]); v.push(data[4 + 2 * i]); }
console.log(splitRooms(n, m, q, u, v, data.slice(3 + 2 * m)).join("\n"));
