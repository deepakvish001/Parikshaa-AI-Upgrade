const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i] for i = 2..n. Return n pairs [paid teams, size of the mouth area].
function surveyAreas(n, up) {
  const size = new Int32Array(n + 1).fill(1);
  const big = new Int32Array(n + 1);
  const child = new Int32Array(n + 1);
  const beside = new Int32Array(n + 1);
  size[0] = 0;
  for (let v = n; v > 1; v--) {
    const p = up[v];
    size[p] += size[v];
    beside[v] = child[p];
    child[p] = v;
    if (size[v] > size[big[p]]) big[p] = v;
  }
  const off = new Array(n + 1).fill(null);
  const teams = new Array(n + 1).fill(null);
  for (let top = n; top >= 1; top--) {
    if (top > 1 && big[up[top]] === top) continue;
    const chain = [];
    for (let v = top; v !== 0; v = big[v]) chain.push(v);
    const m = size[top];
    // For K up to grown, the carried number is grown + low[K].
    // due[t]: the first K to look at when grown reaches t, link[K]: the next one.
    const low = new Int32Array(m + 1);
    const paid = new Int32Array(m + 1);
    const due = new Int32Array(m + 1);
    const link = new Int32Array(m + 1);
    let grown = 0;
    for (let i = chain.length - 1; i >= 0; i--) {
      const v = chain[i];
      const old = grown;
      grown = size[v];
      for (let u = child[v]; u !== 0; u = beside[u]) {
        if (u === big[v]) continue;
        const x = off[u];
        const y = teams[u];
        for (let k = 1; k <= size[u]; k++) {
          low[k] += x[k];
          paid[k] += y[k];
        }
        off[u] = null;
        teams[u] = null;
      }
      for (let t = old + 1; t <= grown && v > 1; t++) {
        link[t] = due[t]; // t itself closes now for the first time
        let k = t;
        while (k !== 0) {
          const after = link[k];
          let at = k === t ? 0 : k - low[k];
          if (at <= grown) {
            paid[k]++;
            low[k] = -grown;
            at = grown + k;
          }
          if (at <= m) {
            link[k] = due[at];
            due[at] = k;
          }
          k = after;
        }
      }
    }
    off[top] = low;
    teams[top] = paid;
  }
  const answer = [];
  for (let k = 1; k <= n; k++) answer.push([teams[1][k], off[1][k] + n]);
  return answer;
}

const n = data[0];
const up = [0, 0, ...data.slice(1)];
console.log(surveyAreas(n, up).map((pair) => pair.join(" ")).join("\n"));
