const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function beatKinds(n, m, q, u, v, s, t) {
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
  const dep = new Int32Array(n + 1);
  const blk = new Int32Array(n + 1);
  const bad = new Int32Array(n + 1);
  const odd = new Int32Array(n + 1);
  const size = new Int32Array(n + 1);
  const heavy = new Int32Array(n + 1);
  const head_of = new Int32Array(n + 1);
  for (let j = 1; j < seen; j++) {
      let x = order[j];
      dep[x] = dep[par[x]] + 1;
      blk[x] = low[x] >= tin[par[x]] ? x : blk[par[x]];
  }
  for (let i = 0; i < m; i++) {
      let x = u[i];
      let y = v[i];
      if ((dep[x] + dep[y]) % 2 == 0) bad[blk[tin[x] > tin[y] ? x : y]] = 1;
  }
  for (let j = 1; j < seen; j++) {
      let x = order[j];
      odd[x] = odd[par[x]] + bad[blk[x]];
  }
  for (let j = seen - 1; j > 0; j--) {
      let x = order[j];
      let p = par[x];
      size[x]++;
      size[p] += size[x];
      if (heavy[p] == 0 || size[x] > size[heavy[p]]) heavy[p] = x;
  }
  for (let j = 0; j < seen; j++) {
      let x = order[j];
      head_of[x] = (j > 0 && heavy[par[x]] == x) ? head_of[par[x]] : x;
  }
  const out = new Array(q);
  for (let i = 0; i < q; i++) {
      let x = s[i];
      let y = t[i];
      let marks = odd[x] + odd[y];
      let parity = (dep[x] + dep[y]) % 2;
      while (head_of[x] != head_of[y]) {
          if (tin[head_of[x]] < tin[head_of[y]]) y = par[head_of[y]];
          else x = par[head_of[x]];
      }
      let meet = tin[x] < tin[y] ? x : y;
      out[i] = marks > 2 * odd[meet] ? 2 : parity;
  }
  return out;
}

const n = data[0], m = data[1], q = data[2];
const u = [], v = [], s = [], t = [];
for (let i = 0; i < m; i++) { u.push(data[3 + 2 * i]); v.push(data[4 + 2 * i]); }
for (let i = 0; i < q; i++) { s.push(data[3 + 2 * m + 2 * i]); t.push(data[4 + 2 * m + 2 * i]); }
console.log(beatKinds(n, m, q, u, v, s, t).join("\n"));
