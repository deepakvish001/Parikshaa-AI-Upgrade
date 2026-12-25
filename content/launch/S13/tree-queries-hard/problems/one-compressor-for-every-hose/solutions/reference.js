const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the cave from which cave i was dug, a[i] the need of its drill, b[i] the loss for each tunnel.
// Return the answers for the caves 1..n. All numbers stay below 2^53.
function pressureNeeded(n, p, a, b) {
  const need = Float64Array.from(a);
  // The parts of the mine lie one after another. A part: its caves (a cave comes after the one above it), the
  // index of the cave above each one, and the indices in order of the loss.
  const cave = new Int32Array(2 * n + 2), up = new Int32Array(2 * n + 2), order = new Int32Array(2 * n + 2);
  const first = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    cave[i] = i + 1;
    up[i] = i === 0 ? 0 : p[i + 1] - 1;
    first[i] = i;
  }
  order.set(first.sort((i, j) => b[i + 1] - b[j + 1]));
  const size = new Int32Array(n), side = new Int32Array(n), dist = new Int32Array(n), index = new Int32Array(n);
  const rows = () => [new Float64Array(n + 1), new Float64Array(n + 1)];
  const steep = rows(), low = rows(), best = rows();
  const parts = [n];
  let used = n;
  while (parts.length > 0) {
    const m = parts.pop();
    used -= m;
    if (m === 2) {
      const u = cave[used], v = cave[used + 1];
      need[u] = Math.max(need[u], a[v] + b[v]);
      need[v] = Math.max(need[v], a[u] + b[u]);
      continue;
    }
    const oldCave = cave.slice(used, used + m), oldUp = up.slice(used, used + m), oldOrder = order.slice(used, used + m);
    size.fill(1, 0, m);
    dist.fill(0, 0, m);
    side.fill(0, 0, m);
    let c = m - 1;
    while (size[c] * 2 < m) {
      size[oldUp[c]] += size[c];
      c--;
    }
    // Two groups of branches around cave c: the branch above c is in group 0.
    let d = 0;
    for (let x = c; x !== 0;) {
      x = oldUp[x];
      dist[x] = ++d;
    }
    side[c] = 2;
    const load = [m - size[c], 0], deep = [d, 0], lines = [0, 0];
    for (let i = 0; i < m; i++) {
      if (i === c || dist[i] > 0) continue;  // c and the caves above it are done
      const x = oldUp[i];
      if (x === c) {
        side[i] = load[0] <= load[1] ? 0 : 1;
        load[side[i]] += size[i];
        dist[i] = 1;
      } else {
        side[i] = side[x];
        dist[i] = dist[x] + 1;
      }
      deep[side[i]] = Math.max(deep[side[i]], dist[i]);
    }
    // The upper border of the lines need = steep * x + low, for x tunnels on the other side of c.
    for (const i of oldOrder) {
      if (i === c) continue;
      const ks = steep[side[i]], ms = low[side[i]];
      let s = lines[side[i]];
      const k = b[oldCave[i]], y = a[oldCave[i]] + k * dist[i];
      if (s > 0 && ks[s - 1] === k && ms[s - 1] >= y) continue;
      while (s > 0 && ms[s - 1] <= y) s--;
      while (s > 1 && (ms[s - 2] - ms[s - 1]) * (k - ks[s - 1]) >= (ms[s - 1] - y) * (ks[s - 1] - ks[s - 2])) s--;
      ks[s] = k;
      ms[s] = y;
      lines[side[i]] = s + 1;
    }
    for (let g = 0; g < 2; g++) {
      const ks = steep[g], ms = low[g];
      let t = 0;
      for (let x = 1; x <= deep[1 - g]; x++) {
        while (t + 1 < lines[g] && ks[t + 1] * x + ms[t + 1] >= ks[t] * x + ms[t]) t++;
        best[1 - g][x] = ks[t] * x + ms[t];
      }
    }
    for (let i = 0; i < m; i++) {
      if (i !== c) need[oldCave[i]] = Math.max(need[oldCave[i]], best[side[i]][dist[i]]);
    }
    for (let g = 0; g < 2; g++) {
      let kept = 0, at = used;
      for (let i = 0; i < m; i++) {
        if (side[i] === 1 - g) continue;
        index[i] = kept;
        cave[used + kept] = oldCave[i];
        up[used + kept] = kept === 0 ? 0 : index[oldUp[i]];
        kept++;
      }
      for (const i of oldOrder) {
        if (side[i] !== 1 - g) order[at++] = index[i];
      }
      used += kept;
      parts.push(kept);
    }
  }
  return Array.from(need.subarray(1));
}

const n = data[0];
const p = [0, 0, ...data.slice(1, n)];
const a = [0, ...data.slice(n, 2 * n)];
const b = [0, ...data.slice(2 * n, 3 * n)];
console.log(pressureNeeded(n, p, a, b).join(" "));
