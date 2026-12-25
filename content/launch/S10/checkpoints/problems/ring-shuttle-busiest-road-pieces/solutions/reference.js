const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// guest j goes from stop start[j] to stop end[j]. Return [largest load, pieces with it].
function busiestPieces(n, start, end) {
  const marks = [[0, 0], [n, 0]];
  for (let j = 0; j < start.length; j++) {
    const a = start[j], b = end[j];
    const cw = (b - a + n) % n;
    let first = a - 1, length = cw;
    if (cw > n - cw) {
      first = b - 1;
      length = n - cw;
    }
    const last = first + length;
    marks.push([first, 1]);
    if (last <= n) marks.push([last, -1]);
    else marks.push([n, -1], [0, 1], [last - n, -1]);
  }
  marks.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  let best = 0, how = 0, load = 0, seen = 0;
  for (const [at, change] of marks) {
    const width = at - seen;
    if (width > 0) {
      if (load > best) {
        best = load;
        how = width;
      } else if (load === best) how += width;
    }
    load += change;
    seen = at;
  }
  return [best, how];
}

const n = data[0], m = data[1];
const start = [], end = [];
for (let j = 0; j < m; j++) {
  start.push(data[2 + 2 * j]);
  end.push(data[3 + 2 * j]);
}
console.log(busiestPieces(n, start, end).join(" "));
