const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// paths is a list of [u, v, w], one way from u to v. Return [entrance, cost].
function bestGate(n, paths) {
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [u, v, w] of paths) {
    adj[u].push([v, w, 0]);
    adj[v].push([u, w, 1]);
  }
  const par = new Int32Array(n + 1);
  const pw = new Int32Array(n + 1);
  const up = new Int32Array(n + 1);
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const x = order[i];
    for (const [y, w, upward] of adj[x]) {
      if (y === par[x]) continue;
      par[y] = x;
      pw[y] = w;
      up[y] = upward;
      order.push(y);
    }
  }
  const total = new Array(n + 1).fill(0);
  const sub = new Int32Array(n + 1);
  const first = new Int32Array(n + 1);
  const second = new Int32Array(n + 1);
  const down = new Int32Array(n + 1);
  const side = new Int32Array(n + 1);
  for (let x = 2; x <= n; x++)
    if (up[x]) {
      total[1] += pw[x];
      sub[x] = pw[x];
    }
  for (let i = n - 1; i > 0; i--) {
    const x = order[i];
    const p = par[x];
    sub[x] = Math.max(sub[x], first[x]);
    if (sub[x] > first[p]) {
      second[p] = first[p];
      first[p] = sub[x];
    } else {
      second[p] = Math.max(second[p], sub[x]);
    }
  }
  for (let i = 1; i < n; i++) {
    const x = order[i];
    const p = par[x];
    if (up[x]) {
      total[x] = total[p] - pw[x];
      down[x] = down[p];
    } else {
      total[x] = total[p] + pw[x];
      down[x] = Math.max(down[p], pw[x]);
    }
    side[x] = Math.max(side[p], sub[x] === first[p] ? second[p] : first[p]);
  }
  let best = 0;
  let cost = 0;
  for (let x = 1; x <= n; x++) {
    const here = total[x] - Math.max(down[x], side[x], first[x]);
    if (best === 0 || here < cost) {
      best = x;
      cost = here;
    }
  }
  return [best, cost];
}

const n = data[0];
const paths = [];
for (let i = 0; i < n - 1; i++) paths.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(bestGate(n, paths).join(" "));
