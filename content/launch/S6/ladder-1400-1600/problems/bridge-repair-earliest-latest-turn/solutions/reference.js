const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rules are pairs [u, v]: u before v. Return [earliest, latest] or [-1, -1].
function turnRange(n, rules, x) {
  const after = Array.from({ length: n + 1 }, () => []);
  const before = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (const [u, v] of rules) {
    after[u].push(v);
    before[v].push(u);
    waiting[v]++;
  }
  const order = [];
  for (let i = 1; i <= n; i++) if (waiting[i] === 0) order.push(i);
  for (let k = 0; k < order.length; k++)
    for (const b of after[order[k]]) if (--waiting[b] === 0) order.push(b);
  if (order.length < n) return [-1, -1];
  const reach = (near) => {
    const seen = new Uint8Array(n + 1);
    seen[x] = 1;
    const todo = [x];
    for (let k = 0; k < todo.length; k++)
      for (const b of near[todo[k]])
        if (!seen[b]) {
          seen[b] = 1;
          todo.push(b);
        }
    return todo.length - 1;
  };
  return [reach(before) + 1, n - reach(after)];
}

const [n, m, x] = data;
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(turnRange(n, rules, x).join(" "));
