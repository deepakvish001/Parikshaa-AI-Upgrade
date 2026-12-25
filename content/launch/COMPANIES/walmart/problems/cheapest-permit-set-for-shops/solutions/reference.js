const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads[j] = [u, v, mask]. Return the smallest fee, or -1.
function minPermitFee(n, need, shops, roads) {
  const graph = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, mask] of roads) {
    graph[u].push(v, mask);
    graph[v].push(u, mask);
  }
  const enough = (have) => {
    const seen = new Uint8Array(n + 1);
    seen[1] = 1;
    const todo = [1];
    while (todo.length) {
      const list = graph[todo.pop()];
      for (let i = 0; i < list.length; i += 2) {
        const y = list[i];
        if (!seen[y] && (list[i + 1] & have) === list[i + 1]) {
          seen[y] = 1;
          todo.push(y);
        }
      }
    }
    let got = 0;
    for (const c of shops) got += seen[c];
    return got >= need;
  };
  let have = (1 << 20) - 1;
  if (!enough(have)) return -1;
  for (let bit = 19; bit >= 0; bit--) {
    const smaller = have & ~(1 << bit);
    if (enough(smaller)) have = smaller;
  }
  return have;
}

const [n, m, s, need] = data;
const shops = data.slice(4, 4 + s);
const roads = [];
for (let j = 0, p = 4 + s; j < m; j++, p += 3) roads.push([data[p], data[p + 1], data[p + 2]]);
console.log(minPermitFee(n, need, shops, roads));
