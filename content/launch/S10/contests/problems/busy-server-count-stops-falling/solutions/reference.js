const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to[1..n] is the next server, to[0] is unused. Return [t, busy].
function steadyMoment(n, to) {
  const pointed = new Int32Array(n + 1);
  const queue = new Int32Array(n);
  for (let v = 1; v <= n; v++) pointed[to[v]]++;
  let tail = 0;
  let head = 0;
  let t = 0;
  for (let v = 1; v <= n; v++) if (pointed[v] === 0) queue[tail++] = v;
  while (head < tail) {
    t++;
    const end = tail;
    while (head < end) {
      const u = to[queue[head++]];
      if (--pointed[u] === 0) queue[tail++] = u;
    }
  }
  return [t, n - tail];
}

console.log(steadyMoment(data[0], [0, ...data.slice(1)]).join(" "));
