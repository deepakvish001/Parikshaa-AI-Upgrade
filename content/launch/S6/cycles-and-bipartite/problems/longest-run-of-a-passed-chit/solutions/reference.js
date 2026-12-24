const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to[i] is the student who gets the chit from i. Return [run, student].
function longestChit(n, to) {
  const run = new Int32Array(n + 1);
  const pos = new Int32Array(n + 1);
  for (let s = 1; s <= n; s++) {
    const path = [];
    let u = s;
    while (!run[u] && !pos[u]) {
      path.push(u);
      pos[u] = path.length;
      u = to[u];
    }
    if (!run[u]) {
      const first = pos[u];
      const size = path.length - first + 1;
      while (path.length >= first) run[path.pop()] = size;
    }
    while (path.length) {
      const v = path.pop();
      run[v] = run[to[v]] + 1;
    }
  }
  let who = 1;
  for (let s = 2; s <= n; s++) if (run[s] > run[who]) who = s;
  return [run[who], who];
}

const n = data[0];
const to = [0, ...data.slice(1)];
console.log(longestChit(n, to).join(" "));
