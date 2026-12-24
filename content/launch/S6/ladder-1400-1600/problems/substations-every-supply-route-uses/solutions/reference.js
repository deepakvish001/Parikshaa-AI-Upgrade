const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lines are pairs [u, v]. Return null for no route, else the critical substations in order.
function mustPass(n, lines) {
  const after = Array.from({ length: n + 1 }, () => []);
  const before = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (const [u, v] of lines) {
    after[u].push(v);
    before[v].push(u);
    waiting[v]++;
  }
  const order = [];
  for (let i = 1; i <= n; i++) if (waiting[i] === 0) order.push(i);
  for (let k = 0; k < order.length; k++)
    for (const b of after[order[k]]) if (--waiting[b] === 0) order.push(b);
  const reach = (start, near) => {
    const seen = new Uint8Array(n + 1);
    seen[start] = 1;
    const todo = [start];
    for (let k = 0; k < todo.length; k++)
      for (const b of near[todo[k]])
        if (!seen[b]) {
          seen[b] = 1;
          todo.push(b);
        }
    return seen;
  };
  const from = reach(1, after), to = reach(n, before);
  if (!from[n]) return null;
  const route = order.filter((v) => from[v] && to[v]);
  const place = new Int32Array(n + 1).fill(-1);
  route.forEach((v, i) => (place[v] = i));
  const critical = [];
  let far = 0;
  route.forEach((v, i) => {
    if (far <= i && v !== 1 && v !== n) critical.push(v);
    for (const b of after[v]) if (place[b] > far) far = place[b];
  });
  return critical;
}

const [n, m] = data;
const lines = [];
for (let i = 0; i < m; i++) lines.push([data[2 + 2 * i], data[3 + 2 * i]]);
const critical = mustPass(n, lines);
console.log(critical === null ? "-1" : [critical.length, ...critical].join(" "));
