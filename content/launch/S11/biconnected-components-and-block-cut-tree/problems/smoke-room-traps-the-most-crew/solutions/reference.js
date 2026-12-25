const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function worstSmoke(n, m, k, people, doors, u, v) {
  let M = m + k;
  const U = new Int32Array(M + 1);
  const V = new Int32Array(M + 1);
  for (let i = 0; i < m; i++) { U[i] = u[i]; V[i] = v[i]; }
  for (let i = 0; i < k; i++) { U[m + i] = 0; V[m + i] = doors[i]; }
  const head = new Int32Array(n + 1);
  const nxt = new Int32Array(2 * M + 1);
  const to = new Int32Array(2 * M + 1);
  for (let i = 0; i <= n; i++) head[i] = -1;
  for (let i = 0; i < M; i++) {
      let a = U[i];
      let b = V[i];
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
  order[0] = 0; stk[0] = 0; tin[0] = 1; low[0] = 1; pe[0] = -1; par[0] = 0; it[0] = head[0];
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
  const sub = new Float64Array(n + 1);
  const cut = new Float64Array(n + 1);
  for (let j = seen - 1; j > 0; j--) {
      let x = order[j];
      let p = par[x];
      sub[x] += people[x];
      sub[p] += sub[x];
      if (p != 0 && low[x] >= tin[p]) cut[p] += sub[x];
  }
  let best = 1;
  for (let i = 2; i <= n; i++)
      if (cut[i] > cut[best]) best = i;
  return [best, cut[best]];
}

let pos = 0;
const next = () => data[pos++];
const n = next(), m = next(), k = next();
const people = [0];
for (let i = 1; i <= n; i++) people.push(next());
const doors = [];
for (let i = 0; i < k; i++) doors.push(next());
const u = [], v = [];
for (let i = 0; i < m; i++) { u.push(next()); v.push(next()); }
console.log(worstSmoke(n, m, k, people, doors, u, v).join(" "));
