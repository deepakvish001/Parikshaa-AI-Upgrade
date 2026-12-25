const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads[i] = [a, b] is road i + 1; a call is [1, e] or [2, u, v]. Return a list of true and false.
function canDrive(n, roads, calls) {
  const m = roads.length;
  const first = new Int32Array(n + 2);
  for (const [a] of roads) first[a + 1]++;
  for (let a = 1; a <= n + 1; a++) first[a] += first[a - 1];
  const fill = first.slice();
  const order = new Int32Array(m);
  roads.forEach(([a], e) => { order[fill[a]++] = e; });
  const to = Int32Array.from(roads, (road) => road[1]);
  const opened = new Int32Array(m).fill(-1);
  const when = new Int32Array(m);
  const reach = new Int32Array(n + 1);
  const answers = [];
  let at = 0;
  while (at < calls.length) {
    when.set(opened);
    reach.fill(0);
    const goals = [];
    while (at < calls.length && goals.length < 32) {
      const [kind, x, y] = calls[at++];
      if (kind === 1) {
        opened[x - 1] = ~opened[x - 1];
        when[x - 1] ^= -1 << goals.length;
      } else {
        reach[x] |= 1 << goals.length;
        goals.push(y);
      }
    }
    if (goals.length === 0) break;
    for (let a = 1; a <= n; a++) {
      const here = reach[a];
      if (here === 0) continue;
      for (let i = first[a]; i < first[a + 1]; i++) {
        const e = order[i];
        reach[to[e]] |= here & when[e];
      }
    }
    goals.forEach((goal, i) => answers.push(((reach[goal] >>> i) & 1) === 1));
  }
  return answers;
}

const [n, m, q] = data;
const roads = [];
for (let e = 0; e < m; e++) roads.push([data[3 + 2 * e], data[4 + 2 * e]]);
const calls = [];
let next = 3 + 2 * m;
for (let i = 0; i < q; i++) {
  const size = data[next] === 1 ? 2 : 3;
  calls.push(data.slice(next, next + size));
  next += size;
}
console.log(canDrive(n, roads, calls).map((yes) => (yes ? "YES" : "NO")).join("\n"));
