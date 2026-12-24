const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows holds n strings. Return [row, column, neighbours].
function busiestRoom(rows) {
  const n = rows.length, m = rows[0].length;
  const cells = rows.join("");
  const lab = new Int32Array(n * m).fill(-1);
  const first = [];
  for (let start = 0; start < n * m; start++) {
    if (lab[start] >= 0) continue;
    const room = first.length;
    first.push(start);
    lab[start] = room;
    const todo = [start];
    while (todo.length) {
      const v = todo.pop();
      const r = Math.floor(v / m), c = v % m;
      for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        const u = a * m + b;
        if (a >= 0 && a < n && b >= 0 && b < m && lab[u] < 0 && cells[u] === cells[v]) {
          lab[u] = room;
          todo.push(u);
        }
      }
    }
  }
  const near = first.map(() => new Set());
  for (let v = 0; v < n * m; v++) {
    for (const u of [v % m + 1 < m ? v + 1 : -1, v + m < n * m ? v + m : -1]) {
      if (u >= 0 && lab[u] !== lab[v]) {
        near[lab[v]].add(lab[u]);
        near[lab[u]].add(lab[v]);
      }
    }
  }
  let best = 0;
  for (let room = 1; room < first.length; room++) {
    if (near[room].size > near[best].size) best = room;
  }
  return [Math.floor(first[best] / m) + 1, (first[best] % m) + 1, near[best].size];
}

const n = Number(data[0]);
console.log(busiestRoom(data.slice(2, 2 + n)).join(" "));
