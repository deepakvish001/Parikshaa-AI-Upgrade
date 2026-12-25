const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent and value are 1-indexed; parent[1] is 0. Return [total, levels] for rooms 1..n.
function openLevels(n, parent, value) {
  const height = new Int32Array(n + 1).fill(1);
  const tall = new Int32Array(n + 1);
  const head = new Int32Array(n + 1);
  const nxt = new Int32Array(n + 1);
  const base = new Int32Array(n + 1);
  for (let v = n; v > 1; v--) {
    const p = parent[v];
    nxt[v] = head[p];
    head[p] = v;
    if (height[v] + 1 > height[p]) {
      height[p] = height[v] + 1;
      tall[p] = v;
    }
  }
  let used = 0;
  for (let v = 1; v <= n; v++) {
    if (v > 1 && tall[parent[v]] === v) base[v] = base[parent[v]];
    else {
      base[v] = used;
      used += height[v];
    }
  }
  const total = new Float64Array(n);
  const best = new Float64Array(n);
  const levels = new Int32Array(n);
  const answer = new Array(n);
  for (let v = n; v >= 1; v--) {
    const start = base[v];
    const top = start + height[v] - 1;
    let changed = 0;
    for (let c = head[v]; c; c = nxt[c]) {
      if (c === tall[v]) continue;
      const h = height[c];
      const other = base[c] + h - 1;
      for (let t = 0; t < h; t++) total[top - 1 - t] += total[other - t];
      changed = Math.max(changed, h);
    }
    for (let i = top - changed; i < top; i++) {
      if (i > start && best[i - 1] > 0) {
        best[i] = total[i] + best[i - 1];
        levels[i] = levels[i - 1] + 1;
      } else {
        best[i] = total[i];
        levels[i] = 1;
      }
    }
    total[top] = value[v];
    const deeper = top > start ? best[top - 1] : 0;
    best[top] = value[v] + Math.max(deeper, 0);
    levels[top] = deeper > 0 ? levels[top - 1] + 1 : 1;
    answer[v - 1] = [best[top], levels[top]];
  }
  return answer;
}

const n = data[0];
const parent = [0, 0, ...data.slice(1, n)];
const value = [0, ...data.slice(n)];
console.log(openLevels(n, parent, value).map((line) => line.join(" ")).join("\n"));
