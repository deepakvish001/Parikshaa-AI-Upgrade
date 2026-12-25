const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest number of pull requests for each question.
function meetingLengths(a, s, x) {
  const n = a.length;
  const table = [a];
  for (let width = 1; 2 * width <= n; width *= 2) {
    const row = table[table.length - 1];
    const next = [];
    for (let i = 0; i + width < row.length; i++) next.push(Math.max(row[i], row[i + width]));
    table.push(next);
  }
  return s.map((start, t) => {
    const left = start - 1;
    let low = 0, high = n - left;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      const k = 31 - Math.clz32(mid);
      const top = Math.max(table[k][left], table[k][left + mid - (1 << k)]);
      if (top * mid <= x[t]) low = mid;
      else high = mid - 1;
    }
    return low;
  });
}

const n = data[0];
const rest = data.slice(2 + n);
console.log(meetingLengths(data.slice(2, 2 + n), rest.filter((_, i) => i % 2 === 0), rest.filter((_, i) => i % 2 === 1)).join(" "));
