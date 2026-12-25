const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return k pairs [p, q], the share of each dancer in lowest terms.
function fairShares(k, m, minutes, can) {
  const share = Array.from({ length: k }, () => [0, 1]);
  const solve = (dancers, all) => {
    if (!dancers.length) return;
    const slots = all.filter((j) => dancers.some((i) => can[i][j] === "1"));
    const count = dancers.length;
    const have = slots.reduce((sum, j) => sum + minutes[j], 0);
    if (!have) return;
    const n = count + slots.length + 2, s = 0, t = n - 1;
    const res = Array.from({ length: n }, () => new Array(n).fill(0));
    dancers.forEach((i, a) => {
      res[s][1 + a] = have;
      slots.forEach((j, b) => {
        if (can[i][j] === "1") res[1 + a][1 + count + b] = 1e9;
      });
    });
    slots.forEach((j, b) => (res[1 + count + b][t] = minutes[j] * count));
    let flow = 0, level, at;
    const push = (u, limit) => {
      if (u === t) return limit;
      for (; at[u] < n; at[u]++) {
        const v = at[u];
        if (res[u][v] > 0 && level[v] === level[u] + 1) {
          const got = push(v, Math.min(limit, res[u][v]));
          if (got) {
            res[u][v] -= got;
            res[v][u] += got;
            return got;
          }
        }
      }
      return 0;
    };
    while (true) {
      level = new Array(n).fill(-1);
      level[s] = 0;
      const q = [s];
      for (let h = 0; h < q.length; h++)
        for (let v = 0; v < n; v++)
          if (res[q[h]][v] > 0 && level[v] < 0) {
            level[v] = level[q[h]] + 1;
            q.push(v);
          }
      if (level[t] < 0) break;
      at = new Array(n).fill(0);
      let got;
      while ((got = push(s, 1e9)) > 0) flow += got;
    }
    if (flow === have * count) {
      let x = have, y = count;
      while (y) [x, y] = [y, x % y];
      for (const i of dancers) share[i] = [have / x, count / x];
      return;
    }
    const poor = dancers.filter((i, a) => level[1 + a] >= 0);
    const rest = dancers.filter((i, a) => level[1 + a] < 0);
    const taken = slots.filter((j) => poor.some((i) => can[i][j] === "1"));
    solve(poor, taken);
    solve(rest, slots.filter((j) => !taken.includes(j)));
  };
  solve([...Array(k).keys()], [...Array(m).keys()]);
  return share;
}

const k = Number(data[0]), m = Number(data[1]);
const minutes = data.slice(2, 2 + m).map(Number);
const can = data.slice(2 + m, 2 + m + k);
console.log(fairShares(k, m, minutes, can).map((pair) => pair.join(" ")).join("\n"));
