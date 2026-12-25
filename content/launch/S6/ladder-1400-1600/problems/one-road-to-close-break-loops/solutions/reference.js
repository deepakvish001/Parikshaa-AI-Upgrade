const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads are pairs [u, v]. Return null for no loop, else the good road numbers in increasing order.
function roadsToClose(n, roads) {
  const after = Array.from({ length: n + 1 }, () => []);
  const count = new Int32Array(n + 1);
  roads.forEach(([u, v], i) => {
    after[u].push([v, i]);
    count[v]++;
  });
  const state = new Int8Array(n + 1), came = new Int32Array(n + 1), at = new Int32Array(n + 1);
  const loop = [];
  for (let s = 1; s <= n && !loop.length; s++) {
    if (state[s]) continue;
    state[s] = 1;
    const stack = [s];
    while (stack.length && !loop.length) {
      let a = stack[stack.length - 1];
      if (at[a] === after[a].length) {
        state[a] = 2;
        stack.pop();
        continue;
      }
      const [b, i] = after[a][at[a]++];
      if (state[b] === 0) {
        state[b] = 1;
        came[b] = i;
        stack.push(b);
      } else if (state[b] === 1) {
        loop.push(i);
        while (a !== b) {
          loop.push(came[a]);
          a = roads[came[a]][0];
        }
      }
    }
  }
  if (!loop.length) return null;
  const good = [];
  for (const closed of loop) {
    const into = count.slice();
    into[roads[closed][1]]--;
    const order = [];
    for (let t = 1; t <= n; t++) if (into[t] === 0) order.push(t);
    for (let k = 0; k < order.length; k++)
      for (const [b, i] of after[order[k]]) if (i !== closed && --into[b] === 0) order.push(b);
    if (order.length === n) good.push(closed + 1);
  }
  return good.sort((x, y) => x - y);
}

const [n, m] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[2 + 2 * i], data[3 + 2 * i]]);
const good = roadsToClose(n, roads);
console.log(good === null ? "-1" : [good.length, ...good].join(" "));
