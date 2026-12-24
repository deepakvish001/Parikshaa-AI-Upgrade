const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// plan holds n strings of . and #. Return the number of good walls.
function goodWalls(plan, k) {
  const n = plan.length, m = plan[0].length;
  const cells = plan.join("");
  const near = (v) => {
    const r = Math.floor(v / m), c = v % m, out = [];
    if (r + 1 < n) out.push(v + m);
    if (r > 0) out.push(v - m);
    if (c + 1 < m) out.push(v + 1);
    if (c > 0) out.push(v - 1);
    return out;
  };
  const label = new Int32Array(n * m);
  const tiles = [0];
  for (let start = 0; start < n * m; start++) {
    if (cells[start] !== "." || label[start]) continue;
    const hall = tiles.length;
    label[start] = hall;
    const todo = [start];
    let found = 0;
    while (todo.length) {
      const v = todo.pop();
      found++;
      for (const u of near(v)) {
        if (cells[u] === "." && !label[u]) {
          label[u] = hall;
          todo.push(u);
        }
      }
    }
    tiles.push(found);
  }
  let good = 0;
  for (let v = 0; v < n * m; v++) {
    if (cells[v] !== "#") continue;
    let total = 1;
    for (const hall of new Set(near(v).map((u) => label[u]))) total += tiles[hall];
    if (total >= k) good++;
  }
  return good;
}

const n = Number(data[0]), k = Number(data[2]);
console.log(goodWalls(data.slice(3, 3 + n), k));
