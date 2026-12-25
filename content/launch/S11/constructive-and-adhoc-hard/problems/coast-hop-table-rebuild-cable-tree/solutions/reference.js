const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d is the k x k table. Return the cables as [tower, tower] pairs, or [] when impossible.
function coastNetwork(k, d) {
  const path = [[1]];
  const cables = [];
  let towers = k;
  for (let x = 1; x < k; x++) {
    const dx = d[0][x];
    let shared = 0, base = 0;
    for (let y = 1; y < x; y++) {
      const s = dx + d[0][y] - d[x][y];
      const g = s >> 1;
      if (s % 2 !== 0 || g < 1 || g >= dx || g >= d[0][y]) return [];
      if (g > shared) { shared = g; base = y; }
    }
    const walk = path[base].slice(0, shared + 1);
    for (let h = shared + 1; h <= dx; h++) {
      const tower = h === dx ? x + 1 : ++towers;
      cables.push([walk[walk.length - 1], tower]);
      walk.push(tower);
    }
    path.push(walk);
  }
  for (let x = 1; x < k; x++)
    for (let y = 1; y < x; y++) {
      const g = (d[0][x] + d[0][y] - d[x][y]) >> 1;
      if (path[x][g] !== path[y][g] || path[x][g + 1] === path[y][g + 1]) return [];
    }
  return cables;
}

const k = data[0];
const d = [];
for (let i = 0; i < k; i++) d.push(data.slice(1 + i * k, 1 + (i + 1) * k));
const cables = coastNetwork(k, d);
if (cables.length === 0) console.log("NO");
else console.log(["YES", cables.length + 1, ...cables.map((c) => c.join(" "))].join("\n"));
