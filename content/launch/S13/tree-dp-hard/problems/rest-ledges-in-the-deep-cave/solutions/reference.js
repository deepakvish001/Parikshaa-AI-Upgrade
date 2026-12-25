const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i] for i = 2..n and cost[i] for i = 1..n. Return the least cost.
function leastLedges(n, k, up, cost) {
  const size = new Int32Array(n + 1).fill(1);
  const deep = new Int32Array(n + 1);
  const big = new Int32Array(n + 1);
  size[0] = 0;
  for (let v = n; v > 1; v--) {
    const p = up[v];
    size[p] += size[v];
    if (big[p] === 0 || deep[v] + 1 > deep[p]) {
      deep[p] = deep[v] + 1;
      big[p] = v;
    }
  }
  const pos = new Int32Array(n + 1);
  const room = new Int32Array(n + 1);
  const at = new Int32Array(n);
  for (let v = 1; v <= n; v++) {
    const p = up[v];
    if (v > 1 && big[p] === v) {
      pos[v] = pos[p] + 1;
    } else if (v > 1) {
      pos[v] = room[p];
      room[p] += size[v];
    }
    room[v] = pos[v] + 1 + size[big[v]];
    at[pos[v]] = v;
  }
  // gap[x + d]: the difference d of the chamber at place x. after: the next place with a gap.
  const gap = new Float64Array(n);
  const total = new Float64Array(n);
  const after = new Int32Array(n).fill(n);
  const first = new Int32Array(n).fill(n);
  let answer = 0;
  for (let x = n - 1; x >= 0; x--) {
    const v = at[x];
    let head = n;
    let have = 0;
    if (big[v]) {
      have = total[x + 1];
      head = first[x + 1];
    }
    for (let y = x + 1 + size[big[v]]; y < x + size[v]; y += size[at[y]]) {
      const d = deep[at[y]];
      while (head <= x + 1 + d) head = after[head];
      for (let j = d; j >= 0; j--) {
        gap[x + 1 + j] += gap[y + j];
        if (gap[x + 1 + j]) {
          after[x + 1 + j] = head;
          head = x + 1 + j;
        }
      }
      have += total[y];
    }
    let extra = have - cost[v];
    while (extra > 0) {
      const cut = Math.min(extra, gap[head]);
      gap[head] -= cut;
      extra -= cut;
      if (gap[head] === 0) head = after[head];
    }
    if (extra < 0) {
      gap[x] = -extra;
      after[x] = head;
      head = x;
    }
    total[x] = cost[v];
    if (k - 1 <= deep[v]) {
      const old = x + k - 1;
      answer += gap[old];
      total[x] -= gap[old];
      gap[old] = 0;
    }
    first[x] = head;
  }
  return answer;
}

const [n, k] = data;
const cost = [0, ...data.slice(2, n + 2)];
const up = [0, 0, ...data.slice(n + 2)];
console.log(String(leastLedges(n, k, up, cost)));
