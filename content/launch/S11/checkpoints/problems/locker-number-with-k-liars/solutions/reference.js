const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// statements holds [t, x]. Return [count, smallest].
function openLockers(top, k, statements) {
  let lies = 0;
  const events = [];
  for (const [t, x] of statements) {
    if (t === 1) {
      lies++;
      events.push(x * 4);
    } else if (t === 2) {
      events.push((x + 1) * 4 + 2);
    } else {
      events.push(x * 4 + 2, (x + 1) * 4);
    }
  }
  const sorted = Float64Array.from(events).sort();
  let total = 0, first = 0, start = 1;
  for (let i = 0; i <= sorted.length; i++) {
    const position = i < sorted.length ? Math.floor(sorted[i] / 4) : top + 1;
    const end = Math.min(position, top + 1);
    if (end > start) {
      if (lies === k) {
        total += end - start;
        if (first === 0) first = start;
      }
      start = end;
    }
    if (i < sorted.length) lies += sorted[i] % 4 === 2 ? 1 : -1;
  }
  return [total, first];
}

const [top, n, k] = data;
const statements = [];
for (let i = 0; i < n; i++) statements.push([data[3 + 2 * i], data[4 + 2 * i]]);
console.log(openLockers(top, k, statements).join(" "));
