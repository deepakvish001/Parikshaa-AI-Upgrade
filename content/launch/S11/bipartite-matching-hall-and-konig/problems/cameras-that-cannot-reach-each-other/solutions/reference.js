const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// doors holds [u, v], rooms numbered from 1. Return the chosen rooms.
function cameraRooms(n, doors) {
  const out = Array.from({ length: n }, () => []);
  for (const [u, v] of doors) out[u - 1].push(v - 1);
  const reach = Array.from({ length: n }, () => new Uint8Array(n));
  for (let s = 0; s < n; s++) {
    const stack = [s];
    reach[s][s] = 1;
    while (stack.length)
      for (const w of out[stack.pop()])
        if (!reach[s][w]) {
          reach[s][w] = 1;
          stack.push(w);
        }
  }
  const reps = [];
  for (let v = 0; v < n; v++) {
    let first = true;
    for (let u = 0; u < v; u++) if (reach[u][v] && reach[v][u]) first = false;
    if (first) reps.push(v);
  }
  const adj = Array.from({ length: n }, () => []);
  for (const u of reps) for (const v of reps) if (u !== v && reach[u][v]) adj[u].push(v);
  const taker = new Int32Array(n).fill(-1);
  const augment = (u, seen) => {
    for (const v of adj[u]) {
      if (seen[v]) continue;
      seen[v] = 1;
      if (taker[v] < 0 || augment(taker[v], seen)) {
        taker[v] = u;
        return true;
      }
    }
    return false;
  };
  for (const u of reps) augment(u, new Uint8Array(n));
  const matched = new Uint8Array(n);
  const left = new Uint8Array(n);
  const right = new Uint8Array(n);
  for (let v = 0; v < n; v++) if (taker[v] >= 0) matched[taker[v]] = 1;
  const todo = reps.filter((u) => !matched[u]);
  for (const u of todo) left[u] = 1;
  while (todo.length) {
    for (const v of adj[todo.pop()]) {
      right[v] = 1;
      const w = taker[v];
      if (w >= 0 && !left[w]) {
        left[w] = 1;
        todo.push(w);
      }
    }
  }
  return reps.filter((v) => left[v] && !right[v]).map((v) => v + 1);
}

const doors = [];
for (let i = 0; i < data[1]; i++) doors.push([data[2 + 2 * i], data[3 + 2 * i]]);
const rooms = cameraRooms(data[0], doors);
console.log(rooms.length);
console.log(rooms.join(" "));
