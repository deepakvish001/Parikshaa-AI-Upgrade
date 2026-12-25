const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// account[i], balance[i] for i = 1..n; queries holds [l, r]. Return one count for each.
function risenAccounts(n, account, balance, queries) {
  const prv = new Int32Array(n + 1), last = new Int32Array(n + 1), tree = new Int32Array(n + 2);
  const stack = Array.from({ length: n + 1 }, () => []);
  const opensAt = Array.from({ length: n + 1 }, () => []);
  const asked = Array.from({ length: n + 1 }, () => []);
  for (let i = 1; i <= n; i++) {
    const a = account[i];
    prv[i] = last[a];
    last[a] = i;
    const st = stack[a];
    while (st.length && balance[st[st.length - 1]] < balance[i]) opensAt[i].push(st.pop());
    st.push(i);
  }
  queries.forEach(([, r], k) => asked[r].push(k));
  const answer = new Array(queries.length).fill(0);
  for (let r = 1; r <= n; r++) {
    for (const i of opensAt[r]) {
      for (let p = prv[i] + 1; p <= n; p += p & -p) tree[p] += 1;
      for (let p = i + 1; p <= n; p += p & -p) tree[p] -= 1;
    }
    for (const k of asked[r]) {
      let total = 0;
      for (let p = queries[k][0]; p > 0; p &= p - 1) total += tree[p];
      answer[k] = total;
    }
  }
  return answer;
}

const n = data[0], q = data[1];
const account = [0], balance = [0];
for (let i = 0; i < n; i++) {
  account.push(data[2 + 2 * i]);
  balance.push(data[3 + 2 * i]);
}
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[2 + 2 * n + 2 * k], data[3 + 2 * n + 2 * k]]);
console.log(risenAccounts(n, account, balance, queries).join("\n"));
