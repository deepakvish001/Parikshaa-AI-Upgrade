const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lane i goes from u[i] to v[i] and turns the spool by t[i]. Return the number of risky stalls.
function countStalls(n, k, u, v, t) {
  const m = u.length;
  const out = new Int32Array(n + 1).fill(-1), back = new Int32Array(n + 1).fill(-1);
  const nextOut = new Int32Array(m), nextBack = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    nextOut[i] = out[u[i]];
    out[u[i]] = i;
    nextBack[i] = back[v[i]];
    back[v[i]] = i;
  }
  const at = out.slice(), comp = new Int32Array(n + 1), size = new Int32Array(n + 1);
  const seen = new Uint8Array(n + 1), bad = new Uint8Array(n + 1);
  const order = [], stk = [];
  for (let s = 1; s <= n; s++) {
    if (seen[s]) continue;
    seen[s] = 1;
    stk.push(s);
    while (stk.length) {
      const x = stk[stk.length - 1];
      if (at[x] >= 0) {
        const y = v[at[x]];
        at[x] = nextOut[at[x]];
        if (!seen[y]) { seen[y] = 1; stk.push(y); }
      } else {
        stk.pop();
        order.push(x);
      }
    }
  }
  const mark = new Array(n + 1).fill(0);
  let groups = 0;
  for (let j = n - 1; j >= 0; j--) {
    const s = order[j];
    if (comp[s]) continue;
    comp[s] = ++groups;
    stk.push(s);
    while (stk.length) {
      const x = stk.pop();
      size[groups]++;
      for (let e = back[x]; e >= 0; e = nextBack[e]) {
        const y = u[e];
        if (!comp[y]) {
          comp[y] = groups;
          mark[y] = (mark[x] - t[e] + k) % k;
          stk.push(y);
        }
      }
    }
  }
  for (let i = 0; i < m; i++)
    if (comp[u[i]] === comp[v[i]] && (mark[u[i]] + t[i]) % k !== mark[v[i]]) bad[comp[u[i]]] = 1;
  let total = 0;
  for (let g = 1; g <= groups; g++) if (bad[g]) total += size[g];
  return total;
}

const [n, m, k] = data;
const u = [], v = [], t = [];
for (let i = 0; i < m; i++) {
  u.push(data[3 + 3 * i]);
  v.push(data[4 + 3 * i]);
  t.push(data[5 + 3 * i]);
}
console.log(countStalls(n, k, u, v, t));
