const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest total number of clinks.
function totalClinks(h, b) {
  const n = h.length;
  let line = h.map((v, i) => [v, b[i]]);
  let total = 0;
  for (let width = 1; width < n; width *= 2) {
    const merged = [];
    for (let low = 0; low < n; low += 2 * width) {
      const mid = Math.min(low + width, n);
      const high = Math.min(low + 2 * width, n);
      let waiting = 0;
      for (let i = low; i < mid; i++) waiting += line[i][1];
      let i = low;
      for (let j = mid; j < high; j++) {
        while (i < mid && line[i][0] <= line[j][0]) {
          waiting -= line[i][1];
          merged.push(line[i++]);
        }
        total += line[j][1] * waiting;
        merged.push(line[j]);
      }
      while (i < mid) merged.push(line[i++]);
    }
    line = merged;
  }
  return total;
}

const n = data[0];
console.log(String(totalClinks(data.slice(1, 1 + n), data.slice(1 + n, 1 + 2 * n))));
