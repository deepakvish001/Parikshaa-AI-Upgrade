const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function possible(limit, cuts, head, nxt, to) {
  const size = 2 * cuts.length;
  const seen = new Int32Array(size), low = new Int32Array(size), part = new Int32Array(size);
  const edge = new Int32Array(size), extra = new Uint8Array(size), stack = [], work = [];
  let clock = 0, parts = 0;
  for (let k = 0; k < cuts.length; k++) if (cuts[k] % 10000000 > limit) extra[2 * k] = 1;
  for (let root = 0; root < size; root++) {
    if (seen[root]) continue;
    seen[root] = low[root] = ++clock;
    edge[root] = head[root];
    stack.push(root);
    work.push(root);
    while (work.length) {
      const node = work[work.length - 1];
      let go = -1;
      if (extra[node]) {
        extra[node] = 0;
        go = node + 1;
      } else if (edge[node] >= 0) {
        go = to[edge[node]];
        edge[node] = nxt[edge[node]];
      }
      if (go >= 0) {
        if (!seen[go]) {
          seen[go] = low[go] = ++clock;
          edge[go] = head[go];
          stack.push(go);
          work.push(go);
        } else if (!part[go] && seen[go] < low[node]) low[node] = seen[go];
        continue;
      }
      work.pop();
      if (work.length && low[node] < low[work[work.length - 1]]) low[work[work.length - 1]] = low[node];
      if (low[node] === seen[node]) {
        parts++;
        while (true) {
          const x = stack.pop();
          part[x] = parts;
          if (x === node) break;
        }
      }
    }
  }
  for (let k = 0; k < size; k += 2) if (part[k] === part[k + 1]) return false;
  return true;
}

// notes: array of [a, s, p, b, t, q] with s and t equal to ">=" or "<=".
function latestStart(n, notes) {
  const set = new Set();
  for (const [a, s, p, b, t, q] of notes) {
    for (const [who, sign, hour] of [[a, s, p], [b, t, q]]) {
      const cut = sign === ">=" ? hour : hour + 1;
      if (cut > 0) set.add(who * 10000000 + cut);
    }
  }
  const cuts = [...set].sort((x, y) => x - y);
  const index = new Map(cuts.map((key, k) => [key, k]));
  const head = new Array(2 * cuts.length).fill(-1), nxt = [], to = [];
  const add = (u, v) => {
    to.push(v);
    nxt.push(head[u]);
    head[u] = to.length - 1;
  };
  for (const [a, s, p, b, t, q] of notes) {
    if ((s === ">=" && p === 0) || (t === ">=" && q === 0)) continue;
    const u = s === ">=" ? 2 * index.get(a * 10000000 + p) : 2 * index.get(a * 10000000 + p + 1) + 1;
    const v = t === ">=" ? 2 * index.get(b * 10000000 + q) : 2 * index.get(b * 10000000 + q + 1) + 1;
    add(u ^ 1, v);
    add(v ^ 1, u);
  }
  for (let k = 0; k + 1 < cuts.length; k++) {
    if (Math.floor(cuts[k] / 10000000) === Math.floor(cuts[k + 1] / 10000000)) {
      add(2 * k + 2, 2 * k);
      add(2 * k + 1, 2 * k + 3);
    }
  }
  const limits = [...new Set([0, ...cuts.map((c) => c % 10000000)])].sort((x, y) => x - y);
  if (!possible(limits[limits.length - 1], cuts, head, nxt, to)) return -1;
  let low = 0, high = limits.length - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (possible(limits[mid], cuts, head, nxt, to)) high = mid;
    else low = mid + 1;
  }
  return limits[low];
}

const n = Number(data[0]), m = Number(data[1]);
const notes = [];
for (let i = 2; i < 2 + 6 * m; i += 6) {
  notes.push([Number(data[i]), data[i + 1], Number(data[i + 2]), Number(data[i + 3]), data[i + 4], Number(data[i + 5])]);
}
console.log(latestStart(n, notes));
