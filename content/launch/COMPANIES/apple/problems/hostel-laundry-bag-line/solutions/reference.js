const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[i] is [type, s, c]. Return [student, clothes] of each bag, front to back.
function laundryLine(limit, events) {
  const line = new Map();
  for (const [kind, s, c] of events) {
    const had = line.get(s);
    if (kind === 1) {
      const total = (had === undefined ? 0 : had) + c;
      if (total > limit) line.delete(s);
      line.set(s, total);
    } else if (had !== undefined) {
      if (had - c <= 0) line.delete(s);
      else line.set(s, had - c);
    }
  }
  return [...line];
}

const [n, limit] = data;
const events = [];
for (let i = 0; i < n; i++) events.push([data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]]);
const result = laundryLine(limit, events);
console.log([result.length, ...result.map((bag) => bag.join(" "))].join("\n"));
