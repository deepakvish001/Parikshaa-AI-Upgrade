const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// plan holds n strings of . and #. Return [halls, biggest].
function hallSummary(plan) {
  const n = plan.length, m = plan[0].length;
  const open = new Uint8Array(n * m);
  for (let v = 0; v < n * m; v++) open[v] = plan[Math.floor(v / m)][v % m] === "." ? 1 : 0;
  let halls = 0, biggest = 0;
  for (let start = 0; start < n * m; start++) {
    if (!open[start]) continue;
    halls++;
    open[start] = 0;
    const todo = [start];
    let cells = 0;
    while (todo.length) {
      const v = todo.pop();
      cells++;
      const r = Math.floor(v / m), c = v % m;
      for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        if (a >= 0 && a < n && b >= 0 && b < m && open[a * m + b]) {
          open[a * m + b] = 0;
          todo.push(a * m + b);
        }
      }
    }
    biggest = Math.max(biggest, cells);
  }
  return [halls, biggest];
}

const n = Number(data[0]);
console.log(hallSummary(data.slice(2, 2 + n)).join(" "));
