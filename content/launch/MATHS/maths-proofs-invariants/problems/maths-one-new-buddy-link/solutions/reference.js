const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// value[i] belongs to room i + 1, edges holds pairs of room numbers. Return 0, 1 or -1.
function oneLink(n, value, edges) {
  const near = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    near[a - 1].push(b - 1);
    near[b - 1].push(a - 1);
  }
  const colour = new Int8Array(n);
  const bad = [];
  let oddGroupExists = false;
  for (let start = 0; start < n; start++) {
    if (colour[start]) continue;
    colour[start] = 1;
    const group = [start];
    let two = true;
    let diff = 0;
    let total = 0;
    for (let head = 0; head < group.length; head++) {
      const room = group[head];
      diff += colour[room] * value[room];
      total += value[room];
      for (const other of near[room]) {
        if (!colour[other]) {
          colour[other] = -colour[room];
          group.push(other);
        } else if (colour[other] === colour[room]) {
          two = false;
        }
      }
    }
    if (!two) oddGroupExists = true;
    if (two ? diff !== 0 : total % 2 !== 0) bad.push({ two, size: group.length, diff, total });
  }
  if (bad.length === 0) return 0;
  if (bad.length > 2) return -1;
  let ok;
  const [a, b] = bad;
  if (bad.length === 1) {
    ok = a.two && a.total % 2 === 0 && (a.size >= 3 || oddGroupExists);
  } else if (!(a.two && b.two)) {
    ok = (a.total + b.total) % 2 === 0;
  } else if (a.size === 1 && b.size === 1) {
    ok = a.diff === b.diff;
  } else {
    ok = Math.abs(a.diff) === Math.abs(b.diff);
  }
  return ok ? 1 : -1;
}

const n = data[0];
const m = data[1];
const value = data.slice(2, 2 + n);
const edges = [];
for (let i = 0; i < m; i++) edges.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(oneLink(n, value, edges));
