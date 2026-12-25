const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// floor: h strings of '.' and '#'. Return the number of pairs, or -1.
function goodSpots(h, w, floor) {
  const id = new Int32Array(h * w).fill(-1);
  let darks = 0;
  let lights = 0;
  for (let r = 0; r < h; r++)
    for (let c = 0; c < w; c++) if (floor[r][c] === ".") id[r * w + c] = (r + c) % 2 === 0 ? darks++ : lights++;
  if (darks !== lights) return -1;
  const n = darks;
  const near = new Array(n);
  for (let r = 0; r < h; r++)
    for (let c = 0; c < w; c++) {
      if (floor[r][c] !== "." || (r + c) % 2) continue;
      const found = [];
      for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]])
        if (x >= 0 && x < h && y >= 0 && y < w && id[x * w + y] >= 0) found.push(id[x * w + y]);
      near[id[r * w + c]] = found;
    }
  const mate = new Int32Array(n).fill(-1);
  const owner = new Int32Array(n).fill(-1);
  const layer = new Int32Array(n);
  const ptr = new Int32Array(n);
  let matched = 0;
  for (;;) {
    const queue = [];
    for (let u = 0; u < n; u++) {
      layer[u] = mate[u] < 0 ? 0 : -1;
      ptr[u] = 0;
      if (mate[u] < 0) queue.push(u);
    }
    for (let i = 0; i < queue.length; i++)
      for (const v of near[queue[i]]) {
        const z = owner[v];
        if (z >= 0 && layer[z] < 0) {
          layer[z] = layer[queue[i]] + 1;
          queue.push(z);
        }
      }
    let gained = 0;
    for (let root = 0; root < n; root++) {
      if (mate[root] >= 0) continue;
      const path = [root];
      while (path.length) {
        const u = path[path.length - 1];
        if (ptr[u] === near[u].length) {
          layer[u] = -1;
          path.pop();
          continue;
        }
        let v = near[u][ptr[u]++];
        const z = owner[v];
        if (z < 0) {
          while (path.length) {
            const x = path.pop();
            const following = mate[x];
            mate[x] = v;
            owner[v] = x;
            v = following;
          }
          gained++;
        } else if (layer[z] === layer[u] + 1) path.push(z);
      }
    }
    if (!gained) break;
    matched += gained;
  }
  if (matched < n) return -1;
  const after = near.map((list, u) => list.map((v) => owner[v]).filter((z) => z !== u));
  const order = new Int32Array(n);
  const low = new Int32Array(n);
  const comp = new Int32Array(n).fill(-1);
  const words = (n + 31) >> 5;
  const reach = [];
  const stack = [];
  ptr.fill(0);
  let clock = 0;
  let total = 0;
  for (let root = 0; root < n; root++) {
    if (order[root]) continue;
    const work = [root];
    while (work.length) {
      const u = work[work.length - 1];
      if (!order[u]) {
        order[u] = low[u] = ++clock;
        stack.push(u);
      }
      if (ptr[u] < after[u].length) {
        const v = after[u][ptr[u]++];
        if (!order[v]) work.push(v);
        else if (comp[v] < 0 && order[v] < low[u]) low[u] = order[v];
        continue;
      }
      work.pop();
      if (work.length && low[u] < low[work[work.length - 1]]) low[work[work.length - 1]] = low[u];
      if (low[u] !== order[u]) continue;
      const name = reach.length;
      const members = [];
      const bits = new Int32Array(words);
      for (;;) {
        const x = stack.pop();
        comp[x] = name;
        members.push(x);
        bits[x >> 5] |= 1 << (x & 31);
        if (x === u) break;
      }
      for (const x of members)
        for (const v of after[x])
          if (comp[v] !== name) {
            const other = reach[comp[v]];
            for (let j = 0; j < words; j++) bits[j] |= other[j];
          }
      reach.push(bits);
      let reached = 0;
      for (let j = 0; j < words; j++) {
        let b = bits[j] - ((bits[j] >>> 1) & 0x55555555);
        b = (b & 0x33333333) + ((b >>> 2) & 0x33333333);
        reached += Math.imul((b + (b >>> 4)) & 0x0f0f0f0f, 0x01010101) >>> 24;
      }
      total += members.length * reached;
    }
  }
  return total;
}

const h = Number(data[0]);
const w = Number(data[1]);
console.log(goodSpots(h, w, data.slice(2, 2 + h)));
