const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads holds [a, b] walkways. Return the string of shifts, or "-1".
function splitShifts(n, roads) {
  const m = roads.length;
  const near = Array.from({ length: n + 1 }, () => []);
  const degree = new Int32Array(n + 1);
  roads.forEach(([a, b], i) => {
    near[a].push([b, i]);
    near[b].push([a, i]);
    degree[a]++;
    degree[b]++;
  });
  let total = m;
  for (let v = 1; v <= n; v++)
    if (degree[v] % 2 === 1) {
      near[v].push([0, total]);
      near[0].push([v, total]);
      total++;
    }
  const used = new Uint8Array(total);
  const shift = new Array(total).fill("M");
  const starts = [0];
  for (let v = 1; v <= n; v++) if (degree[v] >= 4) starts.push(v);
  for (let v = 1; v <= n; v++) starts.push(v);
  for (const start of starts) {
    const stack = [[start, -1]];
    const tour = [];
    while (stack.length > 0) {
      const [v, came] = stack[stack.length - 1];
      const mine = near[v];
      while (mine.length > 0 && used[mine[mine.length - 1][1]]) mine.pop();
      if (mine.length > 0) {
        const [to, e] = mine.pop();
        used[e] = 1;
        stack.push([to, e]);
      } else {
        stack.pop();
        if (came >= 0) tour.push(came);
      }
    }
    if (start >= 1 && degree[start] === 2 && tour.length % 2 === 1) return "-1";
    for (let k = 0; k < tour.length; k++) shift[tour[k]] = k % 2 === 0 ? "M" : "E";
  }
  return shift.slice(0, m).join("");
}

const n = data[0];
const m = data[1];
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(splitShifts(n, roads));
