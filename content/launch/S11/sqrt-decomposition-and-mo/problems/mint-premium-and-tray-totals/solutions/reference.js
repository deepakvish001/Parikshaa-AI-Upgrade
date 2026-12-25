const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// value and mint are 0-based; an event is [type, a, b] as in the input. Return the totals.
function trayTotals(value, mint, events) {
  const n = value.length;
  const limit = Math.floor(Math.sqrt(n));
  const width = limit + 1, blocks = Math.floor((n - 1) / width) + 1;
  const trays = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n; i++) trays[mint[i]].push(i);
  const heavy = new Array(n + 1).fill(null);
  for (let m = 1; m <= n; m++) {
    if (trays[m].length <= limit) continue;
    heavy[m] = new Int32Array(blocks);
    for (const i of trays[m]) heavy[m][(i / width) | 0]++;
  }
  const total = new Float64Array(blocks), added = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) total[(i / width) | 0] += value[i];
  const plain = (low, high) => {
    let sum = 0;
    for (let i = low; i < high; i++) sum += value[i] + added[mint[i]];
    return sum;
  };
  const out = [];
  for (const [t, a, b] of events) {
    if (t === 1) {
      added[a] += b;
      if (heavy[a]) {
        for (let k = 0; k < blocks; k++) total[k] += b * heavy[a][k];
      } else {
        for (const i of trays[a]) total[(i / width) | 0] += b;
      }
    } else {
      const low = a - 1, high = b - 1;
      const first = Math.floor(low / width), last = Math.floor(high / width);
      let answer = 0;
      if (first === last) {
        answer = plain(low, high + 1);
      } else {
        answer = plain(low, (first + 1) * width) + plain(last * width, high + 1);
        for (let k = first + 1; k < last; k++) answer += total[k];
      }
      out.push(answer);
    }
  }
  return out;
}

const n = data[0], q = data[1];
const value = data.slice(2, 2 + n);
const mint = data.slice(2 + n, 2 + 2 * n);
const events = [];
for (let i = 0, at = 2 + 2 * n; i < q; i++, at += 3) events.push([data[at], data[at + 1], data[at + 2]]);
console.log(trayTotals(value, mint, events).join("\n"));
