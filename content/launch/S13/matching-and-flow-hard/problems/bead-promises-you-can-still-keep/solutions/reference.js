const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events holds [1, model, x] or [2, k, 0], all counted from 1. Return the promised numbers in order.
function promisedBeads(stock, left, right, events) {
  const n = left.length;
  const pre = [0];
  for (const s of stock) pre.push(pre[pre.length - 1] + s);
  let size = 1;
  while (size < n) size *= 2;
  const inf = 1e15;
  const total = new Float64Array(2 * size);
  const low = new Float64Array(2 * size).fill(inf);
  const high = new Float64Array(2 * size).fill(-inf);
  for (let i = 0; i < n; i++) {
    low[size + i] = pre[right[i]];
    high[size + i] = pre[left[i] - 1];
  }
  for (let v = size - 1; v; v--) {
    low[v] = Math.min(low[2 * v], low[2 * v + 1]);
    high[v] = Math.max(high[2 * v], high[2 * v + 1]);
  }
  const change = (i, x) => {
    let v = size + i;
    total[v] += x;
    low[v] -= x;
    high[v] += x;
    for (v >>= 1; v; v >>= 1) {
      const a = 2 * v, b = a + 1;
      total[v] = total[a] + total[b];
      low[v] = Math.min(low[a], low[b] - total[a]);
      high[v] = Math.max(high[b], high[a] + total[b]);
    }
  };
  const room = (i) => {
    let v = size + i;
    let bestLow = low[v], bestHigh = high[v] - total[v];
    let after = total[v], before = 0;
    for (; v > 1; v >>= 1) {
      const side = v ^ 1;
      if (v & 1) {
        bestHigh = Math.max(bestHigh, high[side] + before);
        before += total[side];
      } else {
        bestLow = Math.min(bestLow, low[side] - after);
        after += total[side];
      }
    }
    return bestLow - bestHigh;
  };
  const got = new Array(events.length + 1).fill(0);
  const answer = [];
  for (let e = 1; e <= events.length; e++) {
    const [kind, i, x] = events[e - 1];
    if (kind === 1) {
      got[e] = Math.min(x, room(i - 1));
      change(i - 1, got[e]);
      answer.push(got[e]);
    } else {
      change(events[i - 1][1] - 1, 0 - got[i]);
    }
  }
  return answer;
}

const [m, n, q] = data;
let pos = 3 + m;
const stock = data.slice(3, pos);
const left = [], right = [];
for (let i = 0; i < n; i++) {
  left.push(data[pos++]);
  right.push(data[pos++]);
}
const events = [];
for (let e = 0; e < q; e++) {
  if (data[pos] === 1) {
    events.push([1, data[pos + 1], data[pos + 2]]);
    pos += 3;
  } else {
    events.push([2, data[pos + 1], 0]);
    pos += 2;
  }
}
console.log(promisedBeads(stock, left, right, events).join("\n"));
