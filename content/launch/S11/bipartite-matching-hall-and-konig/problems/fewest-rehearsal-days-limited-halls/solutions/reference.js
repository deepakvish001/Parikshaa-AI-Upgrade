const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// pairs holds [x, y], numbered from 1. Return [days, list of days].
function planRehearsals(a, b, k, pairs) {
  const e = pairs.length;
  const ends = pairs.map(([x, y]) => [x - 1, a + y - 1]);
  const deg = new Int32Array(a + b);
  for (const [u, v] of ends) {
    deg[u]++;
    deg[v]++;
  }
  const days = Math.max(...deg, Math.ceil(e / k));
  const at = Array.from({ length: a + b }, () => new Int32Array(days).fill(-1));
  const color = new Int32Array(e);
  const cnt = new Int32Array(days);
  const walk = (x, c, d) => {
    const path = [];
    while (at[x][c] >= 0) {
      const i = at[x][c];
      path.push(i);
      x = ends[i][0] + ends[i][1] - x;
      [c, d] = [d, c];
    }
    return path;
  };
  const flip = (path, c, d) => {
    for (const i of path) at[ends[i][0]][color[i]] = at[ends[i][1]][color[i]] = -1;
    for (const i of path) {
      cnt[color[i]]--;
      color[i] = c + d - color[i];
      cnt[color[i]]++;
      at[ends[i][0]][color[i]] = at[ends[i][1]][color[i]] = i;
    }
  };
  for (let i = 0; i < e; i++) {
    const [u, v] = ends[i];
    let pick = -1;
    for (let c = 0; c < days && pick < 0; c++) if (at[u][c] < 0 && at[v][c] < 0) pick = c;
    if (pick < 0) {
      pick = at[u].indexOf(-1);
      const other = at[v].indexOf(-1);
      flip(walk(v, pick, other), pick, other);
    }
    color[i] = pick;
    at[u][pick] = at[v][pick] = i;
    cnt[pick]++;
  }
  for (;;) {
    let big = 0;
    let small = 0;
    for (let c = 1; c < days; c++) {
      if (cnt[c] > cnt[big]) big = c;
      if (cnt[c] < cnt[small]) small = c;
    }
    if (cnt[big] <= k) break;
    for (let s = 0; s < a + b; s++) {
      if (at[s][big] < 0 || at[s][small] >= 0) continue;
      const path = walk(s, big, small);
      if (path.length % 2) {
        flip(path, big, small);
        break;
      }
    }
  }
  return [days, Array.from(color, (c) => c + 1)];
}

const pairs = [];
for (let i = 0; i < data[2]; i++) pairs.push([data[4 + 2 * i], data[5 + 2 * i]]);
const [days, plan] = planRehearsals(data[0], data[1], data[3], pairs);
console.log(days);
console.log(plan.join(" "));
