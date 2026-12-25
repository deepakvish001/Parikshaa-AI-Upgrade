const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up, coal and dust are indexed 1..n (up[1] = 0). Return the largest total coal.
function bestBlasts(n, up, coal, dust) {
  const len = new Int32Array(n + 1).fill(1);
  const pos = new Int32Array(n + 1).fill(-1);
  const deep = new Int32Array(n + 1);
  const first = new Int32Array(n + 1);
  const after = new Int32Array(n + 1);
  for (let v = n; v >= 2; v--) {
    const p = up[v];
    after[v] = first[p];
    first[p] = v;
    if (len[v] + 1 > len[p]) {
      len[p] = len[v] + 1;
      deep[p] = v;
    }
  }
  let used = 0;
  for (let v = 1; v <= n; v++) {
    if (pos[v] < 0) {
      pos[v] = used;
      used += len[v];
    }
    if (deep[v]) pos[deep[v]] = pos[v] + 1;
  }
  const best = new Float64Array(used + 1);
  for (let v = n; v >= 1; v--) {
    const at = pos[v];
    for (let c = first[v]; c; c = after[c]) {
      if (c === deep[v]) continue;
      for (let d = 0; d < len[c]; d++) best[at + 1 + d] += best[pos[c] + d];
    }
    const skip = len[v] > 1 ? best[at + 1] : 0;
    const far = dust[v] + 1 < len[v] ? best[at + 1 + dust[v]] : 0;
    best[at] = Math.max(coal[v] + far, skip);
  }
  return best[pos[1]];
}

const n = data[0];
const up = [0, 0, ...data.slice(1, n)];
const coal = [0, ...data.slice(n, 2 * n)];
const dust = [0, ...data.slice(2 * n, 3 * n)];
console.log(String(bestBlasts(n, up, coal, dust)));
