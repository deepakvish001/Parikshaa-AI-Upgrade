const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// buffer[j] is the spare time after flight j+1. Each query is [i, d], i from 1. Return [late flights, total minutes].
function knockOn(n, buffer, queries) {
  const before = new Array(n).fill(0);
  const running = new Array(n + 1).fill(0);
  for (let j = 1; j < n; j++) before[j] = before[j - 1] + buffer[j - 1];
  for (let j = 0; j < n; j++) running[j + 1] = running[j] + before[j];
  return queries.map(([i, d]) => {
    const first = i - 1;
    let low = first, stop = n;
    while (low < stop) {
      const mid = (low + stop) >> 1;
      if (before[mid] < before[first] + d) low = mid + 1;
      else stop = mid;
    }
    const late = stop - first;
    return [late, late * (d + before[first]) - (running[stop] - running[first])];
  });
}

const n = data[0], q = data[1];
const buffer = data.slice(2, n + 1);
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[n + 1 + 2 * k], data[n + 2 + 2 * k]]);
console.log(knockOn(n, buffer, queries).map((a) => a.join(" ")).join("\n"));
