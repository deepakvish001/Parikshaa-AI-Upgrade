const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[i] = [kind, a, b]. Return the first event number for each team, or -1.
function readyTimes(n, events, need, teams) {
  const m = events.length, k = teams.length;
  const low = new Int32Array(k).fill(1), high = new Int32Array(k).fill(m + 1);
  const head = new Int32Array(m + 1), next = new Int32Array(k);
  const parent = new Int32Array(n + 1), count = new Int32Array(n + 1);
  const add = new Float64Array(n + 1);
  while (true) {
    head.fill(-1);
    let openLeft = false;
    for (let j = 0; j < k; j++) {
      if (low[j] < high[j]) {
        const mid = (low[j] + high[j]) >> 1;
        next[j] = head[mid];
        head[mid] = j;
        openLeft = true;
      }
    }
    if (!openLeft) break;
    for (let i = 0; i <= n; i++) {
      parent[i] = i;
      count[i] = 1;
      add[i] = 0;
    }
    for (let t = 1; t <= m; t++) {
      let [kind, a, b] = events[t - 1];
      while (parent[a] !== a) a = parent[a];
      if (kind === 2) {
        add[a] += b;
      } else {
        while (parent[b] !== b) b = parent[b];
        if (a !== b) {
          if (count[a] < count[b]) [a, b] = [b, a];
          parent[b] = a;
          add[b] -= add[a];
          count[a] += count[b];
        }
      }
      for (let j = head[t]; j >= 0; j = next[j]) {
        let total = 0;
        for (let s of teams[j]) {
          while (parent[s] !== s) {
            total += add[s];
            s = parent[s];
          }
          total += add[s];
        }
        if (total >= need[j]) high[j] = t;
        else low[j] = t + 1;
      }
    }
  }
  return Array.from(low, (t) => (t > m ? -1 : t));
}

let at = 0;
const n = data[at++], m = data[at++], k = data[at++];
const events = [];
for (let i = 0; i < m; i++) events.push([data[at++], data[at++], data[at++]]);
const need = [], teams = [];
for (let j = 0; j < k; j++) {
  need.push(data[at++]);
  const c = data[at++];
  teams.push(data.slice(at, at + c));
  at += c;
}
console.log(readyTimes(n, events, need, teams).join(" "));
