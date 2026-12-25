const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// parent[i] for i = 2..n; open is a string of 0 and 1; requests are [kind, v]. Return the answers of kind 2.
function boothGroups(n, parent, open, requests) {
  const span = new Int32Array(n + 1).fill(1), start = new Int32Array(n + 1), spot = new Int32Array(n + 1).fill(1);
  for (let v = n; v > 1; v--) span[parent[v]] += span[v];
  for (let v = 2; v <= n; v++) {
    start[v] = spot[parent[v]];
    spot[parent[v]] += span[v];
    spot[v] = start[v] + 1;
  }
  let size = 1, height = 0;
  while (size < n) size *= 2, height++;
  const on = new Int32Array(2 * size), both = new Int32Array(2 * size), none = new Int32Array(2 * size), lazy = new Int32Array(size);
  const flipNode = (i, length) => {
    on[i] = length - on[i];
    const t = both[i];
    both[i] = none[i];
    none[i] = t;
    if (i < size) lazy[i] ^= 1;
  };
  const push = (leaf) => {
    for (let h = height; h > 0; h--) {
      const i = leaf >> h;
      if (lazy[i]) {
        flipNode(2 * i, 1 << (h - 1));
        flipNode(2 * i + 1, 1 << (h - 1));
        lazy[i] = 0;
      }
    }
  };
  const join = (i) => {
    on[i] = on[2 * i] + on[2 * i + 1];
    both[i] = both[2 * i] + both[2 * i + 1];
    none[i] = none[2 * i] + none[2 * i + 1];
  };
  const pull = (leaf) => {
    for (let i = leaf >> 1, length = 2; i > 0; i >>= 1, length *= 2) {
      join(i);
      if (lazy[i]) {
        on[i] = length - on[i];
        const t = both[i];
        both[i] = none[i];
        none[i] = t;
      }
    }
  };
  for (let v = 1; v <= n; v++) {
    const leaf = size + start[v];
    const mine = Number(open[v - 1]);
    const above = v > 1 ? Number(open[parent[v] - 1]) : 0;
    on[leaf] = mine;
    both[leaf] = mine & above;
    none[leaf] = (1 - mine) & (1 - above);
  }
  for (let i = size - 1; i > 0; i--) join(i);
  const answers = [];
  for (const [kind, v] of requests) {
    const first = size + start[v], last = first + span[v] - 1;
    push(first);
    push(last);
    let opened = 0, links = 0;
    for (let lo = first, hi = last + 1, length = 1; lo < hi; lo >>= 1, hi >>= 1, length *= 2) {
      if (lo & 1) {
        if (kind === 1) flipNode(lo, length);
        else opened += on[lo], links += both[lo];
        lo++;
      }
      if (hi & 1) {
        --hi;
        if (kind === 1) flipNode(hi, length);
        else opened += on[hi], links += both[hi];
      }
    }
    if (kind === 1) {
      pull(first);
      pull(last);
    }
    push(first);
    const mine = on[first];
    let above = mine ? both[first] : 1 - none[first];
    if (kind === 1) {
      above ^= 1;
      both[first] = mine & above;
      none[first] = (1 - mine) & (1 - above);
      pull(first);
    } else {
      answers.push(opened - links + (mine & above));
    }
  }
  return answers;
}

const n = Number(data[0]), q = Number(data[1]);
const parent = [0, 0];
for (let i = 3; i < n + 2; i++) parent.push(Number(data[i]));
const requests = [];
for (let k = 0; k < q; k++) requests.push([Number(data[n + 2 + 2 * k]), Number(data[n + 3 + 2 * k])]);
console.log(boothGroups(n, parent, data[2], requests).join("\n"));
