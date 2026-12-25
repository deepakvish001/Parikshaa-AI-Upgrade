const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function push(heap, value, state) {
  let i = heap.length;
  heap.push(null);
  while (i > 0) {
    const p = (i - 1) >> 1;
    if (heap[p][0] <= value) break;
    heap[i] = heap[p];
    i = p;
  }
  heap[i] = [value, state];
}

function pop(heap) {
  const first = heap[0];
  const last = heap.pop();
  let i = 0;
  while (2 * i + 1 < heap.length) {
    let c = 2 * i + 1;
    if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++;
    if (heap[c][0] >= last[0]) break;
    heap[i] = heap[c];
    i = c;
  }
  if (heap.length) heap[i] = last;
  return first;
}
// faulty[0] is junction 1; belts holds [u, v, w]. Return T or -1.
function guaranteedTime(n, k, faulty, belts) {
  const wide = k + 1;
  const back = Array.from({ length: n + 1 }, () => []);
  const out = new Int32Array(n + 1);
  for (const [u, v, w] of belts) {
    back[v].push([u, w]);
    out[u]++;
  }
  const best = new Array((n + 1) * wide).fill(Infinity);
  const worst = new Array((n + 1) * wide).fill(0);
  const seen = new Int32Array((n + 1) * wide);
  const heap = [];
  const relax = (state, value) => {
    if (value < best[state]) {
      best[state] = value;
      push(heap, value, state);
    }
  };
  for (let j = 0; j < wide; j++) relax(n * wide + j, 0);
  const goal = wide + k;
  while (heap.length) {
    const [d, state] = pop(heap);
    if (d > best[state]) continue;
    if (state === goal) return d;
    const v = Math.floor(state / wide), j = state % wide;
    for (const [u, w] of back[v]) {
      if (u === n) continue;
      const here = u * wide + j;
      if (faulty[u - 1] === "0") {
        relax(here, d + w);
        continue;
      }
      if (j < k) relax(here + 1, d + w);
      seen[here]++;
      worst[here] = Math.max(worst[here], d + w);
      if (seen[here] === out[u]) relax(here, worst[here]);
    }
  }
  return -1;
}

const n = Number(data[0]), m = Number(data[1]), k = Number(data[2]);
const belts = [];
for (let i = 0; i < m; i++) belts.push([Number(data[4 + 3 * i]), Number(data[5 + 3 * i]), Number(data[6 + 3 * i])]);
console.log(String(guaranteedTime(n, k, data[3], belts)));
