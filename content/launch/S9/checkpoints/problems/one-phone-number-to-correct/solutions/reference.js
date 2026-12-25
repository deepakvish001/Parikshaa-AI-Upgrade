const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// f[i] is the number nurse i calls; f[0] is unused.
function mostInformed(n, f) {
  const extra = new Int32Array(n + 1).fill(-1); // -1 unknown, -2 on the path
  const path = new Int32Array(n + 1);
  let at = 1;
  let known = 0;
  while (extra[at] === -1) {
    extra[at] = 0;
    known++;
    at = f[at];
  }
  let best = 0;
  for (let start = 2; start <= n; start++) {
    let size = 0;
    at = start;
    while (extra[at] === -1) {
      extra[at] = -2;
      path[size++] = at;
      at = f[at];
    }
    if (extra[at] === -2) {
      let cut = 0;
      while (path[cut] !== at) cut++;
      for (let i = cut; i < size; i++) extra[path[i]] = size - cut;
      size = cut;
    }
    let more = extra[at];
    for (let i = size - 1; i >= 0; i--) extra[path[i]] = ++more;
    best = Math.max(best, extra[start]);
  }
  return known + best;
}

console.log(mostInformed(data[0], [0, ...data.slice(1)]));
