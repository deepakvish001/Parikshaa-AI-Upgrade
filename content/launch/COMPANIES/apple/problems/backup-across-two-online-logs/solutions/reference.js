const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a, b: [start, end] windows in time order.
function finishMinute(a, b, setup, need) {
  let left = need;
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    const low = Math.max(a[i][0], b[j][0]);
    const high = Math.min(a[i][1], b[j][1]);
    const useful = high - low - setup;
    if (useful >= left) return low + setup + left;
    if (useful > 0) left -= useful;
    if (a[i][1] < b[j][1]) i++;
    else j++;
  }
  return -1;
}

const [n, m, setup, need] = data;
const windows = [];
for (let k = 4; k + 1 < data.length; k += 2) windows.push([data[k], data[k + 1]]);
console.log(finishMinute(windows.slice(0, n), windows.slice(n, n + m), setup, need));
