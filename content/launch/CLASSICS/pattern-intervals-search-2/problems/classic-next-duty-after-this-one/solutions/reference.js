const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function nextDuty(starts, ends) {
  const n = starts.length;
  const order = starts.map((s, i) => [s, i + 1]).sort((a, b) => a[0] - b[0]);
  return ends.map((end) => {
    let low = 0;
    let high = n;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (order[mid][0] < end) low = mid + 1;
      else high = mid;
    }
    return low < n ? order[low][1] : -1;
  });
}

const starts = [];
const ends = [];
for (let i = 0; i < data[0]; i++) {
  starts.push(data[1 + 2 * i]);
  ends.push(data[2 + 2 * i]);
}
console.log(nextDuty(starts, ends).join(" "));
