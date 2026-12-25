const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function stillRisky(n, m, q, u, v, plans) {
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
  const br = new Int32Array(n + 1);
  const size = new Int32Array(n + 1);
  const heavy = new Int32Array(n + 1);
  const head_of = new Int32Array(n + 1);
  let all = 0;
  for (let j = 1; j < seen; j++) {
      let x = order[j];
      let cut = low[x] > tin[par[x]] ? 1 : 0;
      all += cut;
      br[x] = br[par[x]] + cut;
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
      let ends0 = plans[4 * i];
      let ends1 = plans[4 * i + 1];
      let ends2 = plans[4 * i + 2];
      let ends3 = plans[4 * i + 3];
      let d0 = 0;
      let d1 = 0;
      let d2 = 0;
      let d3 = 0;
      let d4 = 0;
      let d5 = 0;
      for (let t = 0; t < 6; t++) {
          let x = t == 0 ? ends0 : t == 1 ? ends2 : t == 2 ? ends0 : t == 3 ? ends1 : t == 4 ? ends0 : ends1;
          let y = t == 0 ? ends1 : t == 1 ? ends3 : t == 2 ? ends2 : t == 3 ? ends3 : t == 4 ? ends3 : ends2;
          let sx = br[x] + br[y];
          while (head_of[x] != head_of[y]) {
              if (tin[head_of[x]] < tin[head_of[y]]) y = par[head_of[y]];
              else x = par[head_of[x]];
          }
          let d = sx - 2 * br[tin[x] < tin[y] ? x : y];
          if (t == 0) d0 = d;
          else if (t == 1) d1 = d;
          else if (t == 2) d2 = d;
          else if (t == 3) d3 = d;
          else if (t == 4) d4 = d;
          else d5 = d;
      }
      let one = d2 + d3;
      let other = d4 + d5;
      let common = (d0 + d1 - (one < other ? one : other)) / 2;
      if (common < 0) common = 0;
      out[i] = all - d0 - d1 + common;
  }
  return out;
}

const n = data[0], m = data[1], q = data[2];
const u = [], v = [];
for (let i = 0; i < m; i++) { u.push(data[3 + 2 * i]); v.push(data[4 + 2 * i]); }
console.log(stillRisky(n, m, q, u, v, data.slice(3 + 2 * m)).join("\n"));
