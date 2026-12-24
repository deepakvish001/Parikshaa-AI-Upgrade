const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// closed is a Set of floors. Return the fewest presses or -1.
function liftPresses(n, s, t, u, d, closed) {
  if (s === t) return 0;
  const dist = new Int32Array((n + 1) * 5).fill(-1);
  const queue = [s * 5];
  dist[s * 5] = 0;
  for (let head = 0; head < queue.length; head++) {
    const state = queue[head];
    const floor = Math.floor(state / 5), code = state % 5;
    for (let way = 0; way < 2; way++) {
      const to = way === 0 ? floor + u : floor - d;
      if (to < 1 || to > n || closed.has(to) || code === way * 2 + 2) continue;
      const next = to * 5 + (code === way * 2 + 1 ? way * 2 + 2 : way * 2 + 1);
      if (to === t) return dist[state] + 1;
      if (dist[next] < 0) {
        dist[next] = dist[state] + 1;
        queue.push(next);
      }
    }
  }
  return -1;
}

const [n, s, t, u, d, m] = data;
console.log(liftPresses(n, s, t, u, d, new Set(data.slice(6, 6 + m))));
