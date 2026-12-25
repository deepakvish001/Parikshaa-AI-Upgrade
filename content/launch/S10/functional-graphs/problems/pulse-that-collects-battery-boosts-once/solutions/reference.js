const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to, w, b are for transformers 1..n. Return [lines, stop] for every test (ss[t], es[t]).
// e is at most 10^15, so ordinary numbers are exact.
function runPulses(n, to, w, b, ss, es) {
  const L = 15;
  const waiting = new Int32Array(n + 1);
  const loopLen = new Int32Array(n + 1);
  const reach = new Int32Array(n + 1);
  const loopCost = new Float64Array(n + 1);
  const order = [];
  for (let i = 1; i <= n; i++) waiting[to[i]]++;
  for (let i = 1; i <= n; i++) if (waiting[i] === 0) order.push(i);
  for (let head = 0; head < order.length; head++) {
    const up = to[order[head]];
    if (--waiting[up] === 0) order.push(up);
  }
  for (let s = 1; s <= n; s++) {
    if (!waiting[s] || loopLen[s]) continue;
    const ring = [s];
    let cost = w[s];
    for (let x = to[s]; x !== s; x = to[x]) {
      ring.push(x);
      cost += w[x];
    }
    for (const x of ring) {
      loopLen[x] = reach[x] = ring.length;
      loopCost[x] = cost;
    }
  }
  for (let i = order.length - 1; i >= 0; i--) {
    const v = order[i];
    const up = to[v];
    reach[v] = reach[up] + 1;
    loopLen[v] = loopLen[up];
    loopCost[v] = loopCost[up];
  }
  const table = () => Array.from({ length: L }, () => new Int32Array(n + 1));
  const nxt = table();
  const total = table();
  const peak = table();
  const spend = table();
  for (let i = 1; i <= n; i++) {
    nxt[0][i] = to[i];
    total[0][i] = peak[0][i] = w[i] - b[i];
    spend[0][i] = w[i];
  }
  for (let j = 1; j < L; j++) {
    for (let i = 1; i <= n; i++) {
      const p = nxt[j - 1][i];
      nxt[j][i] = nxt[j - 1][p];
      total[j][i] = total[j - 1][i] + total[j - 1][p];
      peak[j][i] = Math.max(peak[j - 1][i], total[j - 1][i] + peak[j - 1][p]);
      spend[j][i] = spend[j - 1][i] + spend[j - 1][p];
    }
  }
  return ss.map((s, t) => {
    const e = es[t];
    let x = s;
    let used = 0;
    let steps = 0;
    for (let j = L - 1; j >= 0; j--) {
      if (steps + (1 << j) <= reach[s] && used + peak[j][x] <= e) {
        used += total[j][x];
        steps += 1 << j;
        x = nxt[j][x];
      }
    }
    if (steps === reach[s]) {
      let left = e - used;
      const laps = Math.floor(left / loopCost[s]);
      left -= laps * loopCost[s];
      steps += laps * loopLen[s];
      for (let j = L - 1; j >= 0; j--) {
        if (spend[j][x] <= left) {
          left -= spend[j][x];
          steps += 1 << j;
          x = nxt[j][x];
        }
      }
    }
    return [steps, x];
  });
}

const n = data[0];
const q = data[1];
const to = [0, ...data.slice(2, n + 2)];
const w = [0, ...data.slice(n + 2, 2 * n + 2)];
const b = [0, ...data.slice(2 * n + 2, 3 * n + 2)];
const ss = [];
const es = [];
for (let t = 0; t < q; t++) {
  ss.push(data[3 * n + 2 + 2 * t]);
  es.push(data[3 * n + 3 + 2 * t]);
}
console.log(runPulses(n, to, w, b, ss, es).map((r) => r.join(" ")).join("\n"));
