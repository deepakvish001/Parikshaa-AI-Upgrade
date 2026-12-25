const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const TOP = 100001;
// Return [urgency, count] for each question, in order.
function urgentFiles(entries) {
  const files = [];
  const asks = [];
  for (const e of entries) {
    if (e[0] === 1) files.push([e[1], e[2], e[3], asks.length, -1]);
    else if (e[0] === 2) files[e[1] - 1][4] = asks.length;
    else asks.push([e[1], e[2]]);
  }
  const m = asks.length;
  let size = 1;
  while (size < m) size *= 2;
  const atFiles = Array.from({ length: 2 * size }, () => []);
  const atAsks = Array.from({ length: 2 * size }, () => []);
  files.sort((x, y) => x[0] - y[0]);
  for (const f of files) {
    let left = f[3] + size;
    let right = (f[4] < 0 ? m : f[4]) + size;
    for (; left < right; left >>= 1, right >>= 1) {
      if (left & 1) atFiles[left++].push(f);
      if (right & 1) atFiles[--right].push(f);
    }
  }
  const order = asks.map((_, i) => i).sort((i, j) => asks[i][0] - asks[j][0]);
  for (const i of order)
    for (let node = i + size; node > 0; node >>= 1) if (atFiles[node].length) atAsks[node].push(i);
  const answer = asks.map(() => [0, 0]);
  const high = new Int32Array(TOP);
  const times = new Int32Array(TOP);
  for (let node = 1; node < 2 * size; node++) {
    if (!atAsks[node].length) continue;
    const group = atFiles[node];
    let p = 0;
    const touched = [];
    for (const i of atAsks[node]) {
      while (p < group.length && group[p][0] <= asks[i][0]) {
        const w = group[p][2];
        for (let x = TOP - group[p][1]; x < TOP; x += x & -x) {
          if (w > high[x]) {
            if (high[x] === 0) touched.push(x);
            high[x] = w;
            times[x] = 1;
          } else if (w === high[x]) times[x]++;
        }
        p++;
      }
      let [u, c] = answer[i];
      for (let x = TOP - asks[i][1]; x > 0; x &= x - 1) {
        if (high[x] > u) {
          u = high[x];
          c = times[x];
        } else if (high[x] === u) c += times[x];
      }
      answer[i] = [u, c];
    }
    for (const x of touched) {
      high[x] = 0;
      times[x] = 0;
    }
  }
  return answer;
}

let at = 0;
const q = data[at++];
const entries = [];
for (let i = 0; i < q; i++) {
  const kind = data[at++];
  const need = kind === 1 ? 3 : kind === 2 ? 1 : 2;
  entries.push([kind, ...data.slice(at, at + need)]);
  at += need;
}
console.log(urgentFiles(entries).map((p) => p.join(" ")).join("\n"));
