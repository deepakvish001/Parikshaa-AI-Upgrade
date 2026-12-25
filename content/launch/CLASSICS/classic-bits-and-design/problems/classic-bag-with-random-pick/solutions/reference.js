const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each op is [t, v]. Return the codes found by the picks.
function shelf(ops) {
  const row = [];
  const places = new Map();
  const out = [];
  for (const [t, v] of ops) {
    if (t === 1) {
      if (!places.has(v)) places.set(v, []);
      const mine = places.get(v);
      row.push([v, mine.length]);
      mine.push(row.length - 1);
    } else if (t === 2) {
      const mine = places.get(v);
      if (!mine || !mine.length) continue;
      const hole = mine.pop();
      const last = row.pop();
      if (hole < row.length) {
        row[hole] = last;
        places.get(last[0])[last[1]] = hole;
      }
    } else {
      out.push(row[v][0]);
    }
  }
  return out;
}

const ops = [];
for (let i = 0; i < data[0]; i++) ops.push([data[2 * i + 1], data[2 * i + 2]]);
console.log(shelf(ops).join("\n"));
