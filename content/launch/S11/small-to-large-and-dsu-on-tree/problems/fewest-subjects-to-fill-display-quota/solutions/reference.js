const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// All arrays are 1-indexed; parent[1] is 0. Return the answers for branches 1..n.
function minSubjects(n, parent, subject, quota) {
  const size = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const start = new Int32Array(n + 1);
  const freeAt = new Int32Array(n + 1);
  const order = new Int32Array(n);
  for (let v = n; v > 1; v--) {
    const p = parent[v];
    size[p] += size[v];
    if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
  }
  for (let v = 1; v <= n; v++) {
    const p = parent[v];
    if (v > 1) {
      if (heavy[p] === v) start[v] = start[p] + 1;
      else {
        start[v] = freeAt[p];
        freeAt[p] += size[v];
      }
    }
    freeAt[v] = start[v] + 1 + (heavy[v] ? size[heavy[v]] : 0);
    order[start[v]] = v;
  }
  const cnt = new Int32Array(n + 1);
  const groups = new Int32Array(n + 1);
  const books = new Int32Array(n + 1);
  let top = 1;
  while (top * 2 <= n) top *= 2;
  const change = (frequency, sign) => {
    for (let i = n + 1 - frequency; i <= n; i += i & -i) {
      groups[i] += sign;
      books[i] += sign * frequency;
    }
  };
  const add = (x) => {
    const s = subject[x];
    if (cnt[s]) change(cnt[s], -1);
    change(++cnt[s], 1);
  };
  const answer = new Array(n).fill(-1);
  for (let first = n - 1; first >= 0; first--) {
    const head = order[first];
    if (head > 1 && heavy[parent[head]] === head) continue;
    let last = first;
    while (heavy[order[last]]) last++;
    for (let at = last; at >= first; at--) {
      const v = order[at];
      add(v);
      for (let k = at + 1 + (heavy[v] ? size[heavy[v]] : 0); k < at + size[v]; k++) add(order[k]);
      if (quota[v] > size[v]) continue;
      const need = quota[v];
      let place = 0;
      let got = 0;
      let picked = 0;
      for (let step = top; step; step >>= 1) {
        if (place + step <= n && got + books[place + step] < need) {
          place += step;
          got += books[place];
          picked += groups[place];
        }
      }
      const frequency = n - place;
      answer[v - 1] = picked + Math.floor((need - got + frequency - 1) / frequency);
    }
    for (let k = first; k < first + size[head]; k++) {
      const s = subject[order[k]];
      if (cnt[s]) {
        change(cnt[s], -1);
        cnt[s] = 0;
      }
    }
  }
  return answer;
}

const n = data[0];
const parent = [0, 0, ...data.slice(1, n)];
const subject = [0, ...data.slice(n, 2 * n)];
const quota = [0, ...data.slice(2 * n, 3 * n)];
console.log(minSubjects(n, parent, subject, quota).join(" "));
