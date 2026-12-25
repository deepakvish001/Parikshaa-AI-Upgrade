const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Returns the chosen grades, or an empty list if it is impossible.
function bestRow(k, g, a) {
  const n = a.length;
  if ((k - 1) * g + 1 > n) return [];
  const line = [];
  let head = 0;
  let pushed = 0;
  let low = 0;
  const row = [];
  for (let t = 0; t < k; t++) {
    const high = n - 1 - (k - 1 - t) * g;
    while (pushed <= high) {
      while (line.length > head && a[line[line.length - 1]] < a[pushed]) line.pop();
      line.push(pushed);
      pushed++;
    }
    while (line[head] < low) head++;
    const at = line[head];
    row.push(a[at]);
    low = at + g;
  }
  return row;
}

const row = bestRow(d[1], d[2], d.slice(3));
console.log(row.length ? row.join(" ") : "-1");
