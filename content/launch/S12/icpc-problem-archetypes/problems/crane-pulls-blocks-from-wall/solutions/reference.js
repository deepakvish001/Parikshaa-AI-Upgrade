const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function firstOver(v, a, z, x) {
  while (a < z) {
    const m = (a + z) >> 1;
    if (v[m] > x) z = m;
    else a = m + 1;
  }
  return a;
}
function pullBlocks(level, left, right, orders) {
  const n = level.length;
  const order = level.map((_, i) => i).sort((a, b) => level[a] - level[b] || left[a] - left[b]);
  const lefts = order.map((i) => left[i]);
  const rights = order.map((i) => right[i]);
  const start = new Array(n + 3).fill(0);
  for (const h of level) start[h + 1]++;
  for (let h = 1; h < n + 3; h++) start[h] += start[h - 1];
  const low = new Array(n).fill(0);
  const high = new Array(n).fill(-1);
  const from = new Array(n);
  const to = new Array(n);
  for (let i = 0; i < n; i++) {
    const h = level[i];
    if (h > 1) {
      low[i] = firstOver(rights, start[h - 1], start[h], left[i]);
      high[i] = firstOver(lefts, start[h - 1], start[h], right[i] - 1) - 1;
    }
    from[i] = firstOver(rights, start[h + 1], start[h + 2], left[i]);
    to[i] = firstOver(lefts, start[h + 1], start[h + 2], right[i] - 1);
  }
  const gone = new Uint8Array(n);
  const answers = [];
  for (const b of orders) {
    let total = -1;
    if (!gone[b - 1]) {
      gone[b - 1] = 1;
      const stack = [b - 1];
      total = 0;
      while (stack.length) {
        const x = stack.pop();
        for (let k = from[x]; k < to[x]; k++) {
          const i = order[k];
          if (gone[i]) continue;
          let a = low[i];
          let z = high[i];
          while (a <= z && gone[order[a]]) a++;
          while (a <= z && gone[order[z]]) z--;
          low[i] = a;
          high[i] = z;
          const middle = left[i] + right[i];
          if (a > z || middle < 2 * Math.max(left[i], lefts[a]) || middle > 2 * Math.min(right[i], rights[z])) {
            gone[i] = 1;
            stack.push(i);
            total++;
          }
        }
      }
    }
    answers.push(total);
  }
  return answers;
}

const [n, q] = data;
const level = [];
const left = [];
const right = [];
for (let i = 0; i < n; i++) {
  level.push(data[2 + 3 * i]);
  left.push(data[3 + 3 * i]);
  right.push(data[4 + 3 * i]);
}
console.log(pullBlocks(level, left, right, data.slice(2 + 3 * n, 2 + 3 * n + q)).join("\n"));
