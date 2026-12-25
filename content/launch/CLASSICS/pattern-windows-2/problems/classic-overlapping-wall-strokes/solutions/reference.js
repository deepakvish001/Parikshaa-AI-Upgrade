const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each stroke is [start, end, colour]. Return the pieces [left, right, sum].
function paintPieces(strokes) {
  const change = new Map();
  for (const [start, end, colour] of strokes) {
    change.set(start, (change.get(start) || 0) + colour);
    change.set(end, (change.get(end) || 0) - colour);
  }
  const out = [];
  let total = 0;
  let last = 0;
  for (const point of Float64Array.from(change.keys()).sort()) {
    if (total > 0) out.push([last, point, total]);
    total += change.get(point);
    last = point;
  }
  return out;
}

const n = data[0];
const strokes = [];
for (let i = 0; i < n; i++) strokes.push(data.slice(1 + 3 * i, 4 + 3 * i));
const pieces = paintPieces(strokes);
console.log([pieces.length, ...pieces.map((p) => p.join(" "))].join("\n"));
