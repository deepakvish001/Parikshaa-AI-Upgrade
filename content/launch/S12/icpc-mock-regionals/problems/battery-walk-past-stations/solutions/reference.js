const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events holds [kind, first, second, x]. Return the answers of kind 2.
function walkStations(a, C, events) {
  let size = 1;
  while (size < a.length) size *= 2;
  const total = new Float64Array(2 * size);
  const cap = new Float64Array(2 * size).fill(Infinity);
  const need = new Float64Array(2 * size);
  const setLeaf = (node, v) => {
    total[node] = v;
    cap[node] = C;
    need[node] = v < 0 ? -v : 0;
  };
  const join = (node) => {
    const l = 2 * node;
    const r = l + 1;
    total[node] = total[l] + total[r];
    cap[node] = Math.min(cap[l] + total[r], cap[r]);
    need[node] = cap[l] >= need[r] ? Math.max(need[l], need[r] - total[l]) : Infinity;
  };
  a.forEach((v, i) => setLeaf(size + i, v));
  for (let node = size - 1; node > 0; node--) join(node);
  const answers = [];
  for (const [kind, p, s, start] of events) {
    if (kind === 1) {
      let node = size + p - 1;
      setLeaf(node, s);
      for (node >>= 1; node > 0; node >>= 1) join(node);
      continue;
    }
    const first = [];
    const last = [];
    for (let lo = size + p - 1, hi = size + s; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) first.push(lo++);
      if (hi & 1) last.push(--hi);
    }
    while (last.length) first.push(last.pop());
    let x = start;
    for (let node of first) {
      if (x >= need[node]) {
        x = Math.min(x + total[node], cap[node]);
        continue;
      }
      while (node < size) {
        node *= 2;
        if (x >= need[node]) {
          x = Math.min(x + total[node], cap[node]);
          node++;
        }
      }
      x = -(node - size + 1);
      break;
    }
    answers.push(x);
  }
  return answers;
}

const [n, q, C] = data;
const a = data.slice(3, 3 + n);
let at = 3 + n;
const events = [];
for (let j = 0; j < q; j++) {
  const kind = data[at++];
  const first = data[at++];
  const second = data[at++];
  events.push([kind, first, second, kind === 2 ? data[at++] : 0]);
}
console.log(walkStations(a, C, events).join("\n"));
