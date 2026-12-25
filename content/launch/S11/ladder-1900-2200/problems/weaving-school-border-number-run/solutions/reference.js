const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and design[i] are for weaver i, 1..n. Return the n answers in order.
function longestRuns(n, parent, design) {
  const size = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1);
  const place = new Int32Array(n + 1), freeAt = new Int32Array(n + 1), order = new Int32Array(n);
  for (let v = n; v > 1; v--) {
    const p = parent[v];
    size[p] += size[v];
    if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
  }
  freeAt[1] = 1;
  order[0] = 1;
  for (let v = 2; v <= n; v++) {
    place[v] = freeAt[parent[v]];
    freeAt[parent[v]] += size[v];
    freeAt[v] = place[v] + 1;
    order[place[v]] = v;
  }
  const length = new Int32Array(n + 2), present = new Uint8Array(n + 2), answer = new Array(n);
  let best = 0;
  const add = (x) => {
    if (present[x]) return;
    present[x] = 1;
    const left = length[x - 1], right = length[x + 1], joined = left + right + 1;
    length[x] = joined;
    length[x - left] = joined;
    length[x + right] = joined;
    if (joined > best) best = joined;
  };
  for (let head = 1; head <= n; head++) {
    if (head > 1 && heavy[parent[head]] === head) continue;
    const chain = [];
    for (let v = head; v; v = heavy[v]) chain.push(v);
    best = 0;
    let from = 0, to = 0;
    for (let k = chain.length - 1; k >= 0; k--) {
      const v = chain[k], start = place[v], end = place[v] + size[v];
      if (to) {
        for (let i = start; i < from; i++) add(design[order[i]]);
        for (let i = to; i < end; i++) add(design[order[i]]);
      } else {
        for (let i = start; i < end; i++) add(design[order[i]]);
      }
      from = start;
      to = end;
      answer[v - 1] = best;
    }
    for (let i = from; i < to; i++) {
      present[design[order[i]]] = 0;
      length[design[order[i]]] = 0;
    }
  }
  return answer;
}

const n = data[0];
const design = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(longestRuns(n, parent, design).join(" "));
