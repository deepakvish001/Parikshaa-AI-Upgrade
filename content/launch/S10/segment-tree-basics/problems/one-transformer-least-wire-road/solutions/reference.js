const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[j] = [1, i, v] pole i now serves v houses, [2, l, r] question.
function wireNeeded(x, w, events) {
  const n = x.length;
  let size = 1;
  while (size <= n) size *= 2;
  const count = new Float64Array(2 * size);
  const moment = new Float64Array(2 * size);
  for (let i = 0; i < n; i++) {
    count[size + i] = w[i];
    moment[size + i] = w[i] * x[i];
  }
  for (let node = size - 1; node > 0; node--) {
    count[node] = count[2 * node] + count[2 * node + 1];
    moment[node] = moment[2 * node] + moment[2 * node + 1];
  }
  const prefix = (tree, end) => {
    let total = 0;
    for (let lo = size, hi = size + end; lo < hi; lo >>= 1, hi >>= 1) if (hi & 1) total += tree[--hi];
    return total;
  };
  const answers = [];
  for (const [t, a, b] of events) {
    if (t === 1) {
      const more = b - count[size + a - 1];
      for (let node = size + a - 1; node > 0; node >>= 1) {
        count[node] += more;
        moment[node] += more * x[a - 1];
      }
      continue;
    }
    const before = prefix(count, a - 1);
    const upto = prefix(count, b);
    const houses = upto - before;
    if (houses === 0) {
      answers.push(0);
      continue;
    }
    let need = before + Math.floor((houses + 1) / 2);
    let node = 1;
    while (node < size) {
      node *= 2;
      if (count[node] < need) {
        need -= count[node];
        node++;
      }
    }
    const p = node - size;
    const near = prefix(count, p + 1);
    const nearMoment = prefix(moment, p + 1);
    const left = x[p] * (near - before) - (nearMoment - prefix(moment, a - 1));
    const right = prefix(moment, b) - nearMoment - x[p] * (upto - near);
    answers.push(left + right);
  }
  return answers;
}

const [n, q] = data;
const x = data.slice(2, 2 + n);
const w = data.slice(2 + n, 2 + 2 * n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(2 + 2 * n + 3 * i, 5 + 2 * n + 3 * i));
console.log(wireNeeded(x, w, events).join("\n"));
