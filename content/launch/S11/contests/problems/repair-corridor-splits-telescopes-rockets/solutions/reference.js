const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// halls[i-1] is 'T', 'R' or '.'; edges holds [u, v], 1-based. Return [damage, count].
function worstCorridor(n, halls, edges) {
  const near = Array.from({ length: n + 1 }, () => []);
  edges.forEach(([u, v], i) => {
    near[u].push([v, i]);
    near[v].push([u, i]);
  });
  const tel = new Array(n + 1).fill(0), roc = new Array(n + 1).fill(0);
  const tin = new Array(n + 1).fill(0), low = new Array(n + 1).fill(0);
  const at = new Array(n + 1).fill(0), came = new Array(n + 1).fill(-1);
  let T = 0, R = 0, best = 0, hurt = 0, clockNow = 1;
  for (let i = 1; i <= n; i++) {
    tel[i] = halls[i - 1] === "T" ? 1 : 0;
    roc[i] = halls[i - 1] === "R" ? 1 : 0;
    T += tel[i];
    R += roc[i];
  }
  tin[1] = low[1] = 1;
  const path = [1];
  while (path.length) {
    const x = path[path.length - 1];
    if (at[x] < near[x].length) {
      const [y, i] = near[x][at[x]++];
      if (i === came[x]) continue;
      if (tin[y]) {
        low[x] = Math.min(low[x], tin[y]);
      } else {
        tin[y] = low[y] = ++clockNow;
        came[y] = i;
        path.push(y);
      }
    } else {
      path.pop();
      if (!path.length) break;
      const p = path[path.length - 1];
      low[p] = Math.min(low[p], low[x]);
      tel[p] += tel[x];
      roc[p] += roc[x];
      const damage = low[x] > tin[p] ? tel[x] * (R - roc[x]) + roc[x] * (T - tel[x]) : 0;
      if (damage > best) {
        best = damage;
        hurt = 1;
      } else if (damage === best && damage > 0) {
        hurt++;
      }
    }
  }
  return [best, best > 0 ? hurt : edges.length];
}

const n = Number(data[0]), m = Number(data[1]);
const halls = data[2];
const edges = [];
for (let i = 0; i < m; i++) edges.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(worstCorridor(n, halls, edges).join(" "));
