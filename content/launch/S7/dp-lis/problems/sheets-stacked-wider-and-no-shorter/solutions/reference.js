const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The largest number of boards in one stack.
function tallestStack(n, w, h) {
  const boards = w.map((x, i) => [x, h[i]]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const ends = [];
  for (let i = 0, j = 0; i < n; i = j) {
    const found = [];
    for (j = i; j < n && boards[j][0] === boards[i][0]; j++) {
      let lo = 0, hi = ends.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (ends[mid] <= boards[j][1]) lo = mid + 1;
        else hi = mid;
      }
      found.push([lo, boards[j][1]]);
    }
    for (const [k, tall] of found) {
      if (k === ends.length) ends.push(tall);
      else if (tall < ends[k]) ends[k] = tall;
    }
  }
  return ends.length;
}

const n = data[0];
const w = [], h = [];
for (let i = 0; i < n; i++) {
  w.push(data[1 + 2 * i]);
  h.push(data[2 + 2 * i]);
}
console.log(tallestStack(n, w, h));
