const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// lines[i] is ["+", u, v, d], ["-", j] or ["?", u, v]. Return the answers as strings.
function dateNotes(n, lines) {
  const q = lines.length;
  const notes = [];
  const start = [];
  const stop = [];
  lines.forEach((line, i) => {
    if (line[0] === "+") {
      notes.push(line);
      start.push(i);
      stop.push(q);
    } else if (line[0] === "-") stop[line[1] - 1] = i;
  });
  const tree = Array.from({ length: 4 * q }, () => []);
  const place = (node, low, high, first, last, note) => {
    if (first <= low && high <= last) {
      tree[node].push(note);
      return;
    }
    const mid = (low + high) >> 1;
    if (first <= mid) place(2 * node, low, mid, first, last, note);
    if (last > mid) place(2 * node + 1, mid + 1, high, first, last, note);
  };
  notes.forEach((note, j) => place(1, 0, q - 1, start[j], stop[j] - 1, note));
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const bad = new Int32Array(n + 1);
  const step = new Array(n + 1).fill(0);
  for (let i = 0; i <= n; i++) parent[i] = i;
  const history = [];
  const out = [];
  const find = (x) => {
    let year = 0;
    while (parent[x] !== x) {
      year += step[x];
      x = parent[x];
    }
    return [x, year];
  };
  const add = ([, u, v, d]) => {
    let [a, yearU] = find(u);
    let [b, yearV] = find(v);
    if (a === b) {
      if (yearV - yearU !== d) {
        bad[a]++;
        history.push([0, a]);
      }
      return;
    }
    let shift = yearU + d - yearV;
    if (size[a] < size[b]) {
      [a, b] = [b, a];
      shift = -shift;
    }
    parent[b] = a;
    step[b] = shift;
    size[a] += size[b];
    bad[a] += bad[b];
    history.push([b, a]);
  };
  const walk = (node, low, high) => {
    const mark = history.length;
    for (const note of tree[node]) add(note);
    if (low < high) {
      const mid = (low + high) >> 1;
      walk(2 * node, low, mid);
      walk(2 * node + 1, mid + 1, high);
    } else if (lines[low][0] === "?") {
      const [a, yearU] = find(lines[low][1]);
      const [b, yearV] = find(lines[low][2]);
      out.push(a !== b ? "unknown" : bad[a] ? "clash" : String(yearV - yearU));
    }
    while (history.length > mark) {
      const [child, root] = history.pop();
      if (child === 0) bad[root]--;
      else {
        parent[child] = child;
        step[child] = 0;
        size[root] -= size[child];
        bad[root] -= bad[child];
      }
    }
  };
  walk(1, 0, q - 1);
  return out;
}

const n = Number(data[0]);
const q = Number(data[1]);
let at = 2;
const lines = [];
for (let i = 0; i < q; i++) {
  const kind = data[at];
  const width = kind === "+" ? 3 : kind === "-" ? 1 : 2;
  lines.push([kind, ...data.slice(at + 1, at + 1 + width).map(Number)]);
  at += 1 + width;
}
console.log(dateNotes(n, lines).join("\n"));
