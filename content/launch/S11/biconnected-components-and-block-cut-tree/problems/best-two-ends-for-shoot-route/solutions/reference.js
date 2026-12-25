const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestShoot(n, m, value, u, v) {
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
  const blk = new Int32Array(n + 1);
  const sum = new Float64Array(n + 1);
  const one = new Float64Array(n + 1);
  const two = new Float64Array(n + 1);
  const down = new Float64Array(n + 1);
  for (let j = 1; j < seen; j++) {
      let x = order[j];
      blk[x] = low[x] >= tin[par[x]] ? x : blk[par[x]];
  }
  let best = value[1];
  for (let j = seen - 1; j > 0; j--) {
      let x = order[j];
      let h = blk[x];
      let go = down[x] > 0 ? down[x] - value[x] : 0;
      sum[h] += value[x];
      if (go > one[h]) { two[h] = one[h]; one[h] = go; }
      else if (go > two[h]) two[h] = go;
      if (h == x) {
          let p = par[x];
          let whole = sum[h] + value[p];
          let reach = whole + one[h];
          if (reach + two[h] > best) best = reach + two[h];
          if (down[p] > 0 && down[p] + reach - value[p] > best) best = down[p] + reach - value[p];
          if (reach > down[p]) down[p] = reach;
      }
  }
  return best;
}

const n = data[0], m = data[1];
const value = [0, ...data.slice(2, 2 + n)];
const u = [], v = [];
for (let i = 0; i < m; i++) { u.push(data[2 + n + 2 * i]); v.push(data[3 + n + 2 * i]); }
console.log(String(bestShoot(n, m, value, u, v)));
