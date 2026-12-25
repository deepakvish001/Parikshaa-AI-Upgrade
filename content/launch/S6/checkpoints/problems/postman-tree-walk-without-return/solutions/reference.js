const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i] for i = 2..n; letters is a list of house numbers.
function shortestWalk(n, up, letters) {
  const depth = new Int32Array(n + 1);
  for (let i = 2; i <= n; i++) depth[i] = depth[up[i]] + 1;
  const needed = new Uint8Array(n + 1);
  let deepest = 0;
  for (const h of letters) {
    needed[h] = 1;
    deepest = Math.max(deepest, depth[h]);
  }
  let lanes = 0;
  for (let v = n; v >= 2; v--)
    if (needed[v]) {
      needed[up[v]] = 1;
      lanes++;
    }
  return 2 * lanes - deepest;
}

const n = data[0];
const up = [0, 0, ...data.slice(2, n + 1)];
console.log(shortestWalk(n, up, data.slice(n + 1)));
