const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// wall[i] is row i + 1. An event is [1, i, s] or [2, l, r, c]. Return [row, column] for every type 2.
function trackParcels(h, w, wall, events) {
  let size = 1;
  while (size < h) size *= 2;
  const out = new Int32Array(2 * size * w);
  const jam = new Int32Array(2 * size * w);
  for (let n = 0; n < 2 * size; n++)
    for (let c = 0; c < w; c++) out[n * w + c] = c;
  const setRow = (i, s) => {
    const at = (size + i) * w;
    for (let c = 0; c < w; c++) {
      let to = c;
      if (s[c] === "L" && c > 0) to = c - 1;
      else if (s[c] === "R" && c < w - 1) to = c + 1;
      out[at + c] = to;
      jam[at + c] = s[c] === "X" ? i + 1 : 0;
    }
  };
  const pull = (node) => {
    const a = 2 * node * w;
    const b = a + w;
    for (let c = 0; c < w; c++) {
      const mid = out[a + c];
      const stuck = jam[a + c];
      out[node * w + c] = stuck ? mid : out[b + mid];
      jam[node * w + c] = stuck ? stuck : jam[b + mid];
    }
  };
  for (let i = 0; i < h; i++) setRow(i, wall[i]);
  for (let node = size - 1; node > 0; node--) pull(node);
  const reports = [];
  for (const e of events) {
    if (e[0] === 1) {
      setRow(e[1] - 1, e[2]);
      for (let node = (size + e[1] - 1) >> 1; node > 0; node >>= 1) pull(node);
      continue;
    }
    const first = [];
    const last = [];
    for (let lo = size + e[1] - 1, hi = size + e[2]; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) first.push(lo++);
      if (hi & 1) last.push(--hi);
    }
    while (last.length) first.push(last.pop());
    let c = e[3] - 1;
    let stuck = 0;
    for (let x = 0; x < first.length && !stuck; x++) {
      stuck = jam[first[x] * w + c];
      c = out[first[x] * w + c];
    }
    reports.push([stuck, c + 1]);
  }
  return reports;
}

const h = Number(data[0]);
const w = Number(data[1]);
const q = Number(data[2]);
const wall = data.slice(3, 3 + h);
let at = 3 + h;
const events = [];
for (let k = 0; k < q; k++) {
  if (data[at] === "1") {
    events.push([1, Number(data[at + 1]), data[at + 2]]);
    at += 3;
  } else {
    events.push([2, Number(data[at + 1]), Number(data[at + 2]), Number(data[at + 3])]);
    at += 4;
  }
}
console.log(trackParcels(h, w, wall, events).map((p) => p.join(" ")).join("\n"));
