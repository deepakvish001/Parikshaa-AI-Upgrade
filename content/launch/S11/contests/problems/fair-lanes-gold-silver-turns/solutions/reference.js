const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function find(leader, x) {
  while (leader[x] !== x) {
    leader[x] = leader[leader[x]];
    x = leader[x];
  }
  return x;
}
// Return the lane numbers in walking order, or [] if there is no procession.
function processionRoute(n, u, v, colour) {
  const m = u.length;
  const gold = Array.from({ length: n + 1 }, () => []);
  const silver = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < m; i++) {
    const side = colour[i] === "G" ? gold : silver;
    side[u[i]].push(2 * i);
    side[v[i]].push(2 * i + 1);
  }
  const leader = new Int32Array(m);
  const mate = new Int32Array(2 * m);
  for (let i = 0; i < m; i++) leader[i] = i;
  for (let s = 1; s <= n; s++) {
    if (gold[s].length !== silver[s].length) return [];
    for (let i = 0; i < gold[s].length; i++) {
      const a = find(leader, gold[s][i] >> 1);
      leader[a] = find(leader, silver[s][i] >> 1);
    }
  }
  let walks = 0;
  for (let i = 0; i < m; i++) if (find(leader, i) === i) walks++;
  for (let s = 1; s <= n; s++) {
    const g = gold[s];
    const t = silver[s];
    for (let i = 1; i < g.length; i++) {
      const a = find(leader, g[0] >> 1);
      const b = find(leader, g[i] >> 1);
      if (a !== b) {
        leader[a] = b;
        [t[0], t[i]] = [t[i], t[0]];
        walks--;
      }
    }
  }
  if (walks !== 1) return [];
  for (let s = 1; s <= n; s++)
    for (let i = 0; i < gold[s].length; i++) {
      mate[gold[s][i]] = silver[s][i];
      mate[silver[s][i]] = gold[s][i];
    }
  const order = [];
  let end = 0;
  do {
    order.push((end >> 1) + 1);
    end = mate[end ^ 1];
  } while (end !== 0);
  return order;
}

const n = Number(data[0]);
const m = Number(data[1]);
const u = [];
const v = [];
const colour = [];
for (let i = 0; i < m; i++) {
  u.push(Number(data[2 + 3 * i]));
  v.push(Number(data[3 + 3 * i]));
  colour.push(data[4 + 3 * i]);
}
const order = processionRoute(n, u, v, colour);
console.log(order.length ? order.join(" ") : "-1");
