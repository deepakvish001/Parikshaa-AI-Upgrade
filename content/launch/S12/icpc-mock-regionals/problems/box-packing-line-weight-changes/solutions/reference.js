const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function runPacker(C, w, queries) {
  const n = w.length;
  let size = 1;
  while (size < n) size *= 2;
  const W = C + 1;
  const boxes = new Int32Array(2 * size * W);
  const after = new Int32Array(2 * size * W);
  for (let i = 0; i < 2 * size; i++) for (let s = 0; s <= C; s++) after[i * W + s] = s;
  const leaf = (i, x) => {
    for (let s = 0; s <= C; s++) {
      const fits = s > 0 && s + x <= C;
      boxes[i * W + s] = fits ? 0 : 1;
      after[i * W + s] = fits ? s + x : x;
    }
  };
  const pull = (i) => {
    for (let s = 0; s <= C; s++) {
      const mid = after[2 * i * W + s];
      boxes[i * W + s] = boxes[2 * i * W + s] + boxes[(2 * i + 1) * W + mid];
      after[i * W + s] = after[(2 * i + 1) * W + mid];
    }
  };
  for (let i = 0; i < n; i++) leaf(size + i, w[i]);
  for (let i = size - 1; i > 0; i--) pull(i);
  const answer = [];
  for (const [kind, a, b] of queries) {
    if (kind === 1) {
      leaf(size + a - 1, b);
      for (let i = (size + a - 1) >> 1; i; i >>= 1) pull(i);
      continue;
    }
    const left = [];
    const right = [];
    for (let low = size + a - 1, high = size + (kind === 2 ? b : n); low < high; low >>= 1, high >>= 1) {
      if (low & 1) left.push(low++);
      if (high & 1) right.push(--high);
    }
    let used = 0;
    let s = 0;
    let found = -1;
    for (let node of left.concat(right.reverse())) {
      if (kind === 3 && used + boxes[node * W + s] >= b) {
        while (node < size) {
          node *= 2;
          if (used + boxes[node * W + s] < b) {
            used += boxes[node * W + s];
            s = after[node * W + s];
            node++;
          }
        }
        found = node - size + 1;
        break;
      }
      used += boxes[node * W + s];
      s = after[node * W + s];
    }
    answer.push(kind === 2 ? used : found);
  }
  return answer;
}

const [n, q, C] = data;
const w = data.slice(3, 3 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(3 + n + 3 * i, 6 + n + 3 * i));
console.log(runPacker(C, w, queries).join(" "));
