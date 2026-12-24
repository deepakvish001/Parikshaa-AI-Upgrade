const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// rows holds n strings of # and . . Return [shapes, most].
function patchShapes(rows) {
  const n = rows.length, m = rows[0].length;
  const cells = rows.join("");
  const seen = new Uint8Array(n * m);
  const groups = new Map();
  let most = 0;
  for (let start = 0; start < n * m; start++) {
    if (seen[start] || cells[start] !== "#") continue;
    seen[start] = 1;
    const patch = [start];
    for (let head = 0; head < patch.length; head++) {
      const v = patch[head];
      const r = Math.floor(v / m), c = v % m;
      for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
        const u = a * m + b;
        if (a >= 0 && a < n && b >= 0 && b < m && cells[u] === "#" && !seen[u]) {
          seen[u] = 1;
          patch.push(u);
        }
      }
    }
    let points = patch.map((v) => [Math.floor(v / m), v % m]);
    let name = "";
    for (let turn = 0; turn < 4; turn++) {
      let lowR = Infinity, lowC = Infinity;
      for (const [r, c] of points) {
        lowR = Math.min(lowR, r);
        lowC = Math.min(lowC, c);
      }
      const form = points.map(([r, c]) => (r - lowR) * 1000000 + c - lowC).sort((x, y) => x - y).join(",");
      if (turn === 0 || form < name) name = form;
      points = points.map(([r, c]) => [c, -r]);
    }
    const seenBefore = (groups.get(name) || 0) + 1;
    groups.set(name, seenBefore);
    most = Math.max(most, seenBefore);
  }
  return [groups.size, most];
}

const n = Number(data[0]);
console.log(patchShapes(data.slice(2, 2 + n)).join(" "));
