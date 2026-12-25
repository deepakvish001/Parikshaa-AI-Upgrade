const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function replayLedger(limit, orders, requests) {
  let size = 1;
  while (size < orders.length) size *= 2;
  const add = new Array(2 * size).fill(0);
  const low = new Array(2 * size).fill(0);
  const high = new Array(2 * size).fill(limit);
  const run = (node, h) => Math.min(high[node], Math.max(low[node], h + add[node]));
  const join = (node) => {
    const a = 2 * node, b = 2 * node + 1;
    add[node] = add[a] + add[b];
    low[node] = run(b, low[a]);
    high[node] = run(b, high[a]);
  };
  orders.forEach((v, i) => (add[size + i] = v));
  for (let node = size - 1; node > 0; node--) join(node);
  const answers = [];
  for (const [kind, first, second, third] of requests) {
    if (kind === 1) {
      let node = size + first - 1;
      add[node] = second;
      for (node >>= 1; node > 0; node >>= 1) join(node);
      continue;
    }
    let holding = third;
    const later = [];
    for (let left = first - 1 + size, right = second + size; left < right; left >>= 1, right >>= 1) {
      if (left & 1) holding = run(left++, holding);
      if (right & 1) later.push(--right);
    }
    while (later.length > 0) holding = run(later.pop(), holding);
    answers.push(holding);
  }
  return answers;
}

let at = 0;
const n = data[at++], q = data[at++], limit = data[at++];
const orders = data.slice(at, at + n);
at += n;
const requests = [];
for (let k = 0; k < q; k++) {
  const kind = data[at++], first = data[at++], second = data[at++];
  requests.push([kind, first, second, kind === 2 ? data[at++] : 0]);
}
const answers = replayLedger(limit, orders, requests);
if (answers.length > 0) console.log(answers.join("\n"));
