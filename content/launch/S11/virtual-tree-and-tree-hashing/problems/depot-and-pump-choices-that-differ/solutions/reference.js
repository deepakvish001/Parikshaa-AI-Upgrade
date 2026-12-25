const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countChoices(n, tracks) {
  const mix = (x, salt) => {
    x = Math.imul(x ^ salt, 0x2c1b3c6d);
    x ^= x >>> 15;
    x = Math.imul(x, 0x297a2d39);
    return x ^ (x >>> 13);
  };
  const adj = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of tracks) {
    adj[a].push(b);
    adj[b].push(a);
  }
  const above = new Int32Array(n + 1), order = [1];
  for (let i = 0; i < order.length; i++) {
    const v = order[i];
    for (const u of adj[v])
      if (u !== above[v]) {
        above[u] = v;
        order.push(u);
      }
  }
  const key = (x, y) => (x >>> 0) * 2097152 + (y >>> 11);
  const down = new Array(n + 1), up = new Array(n + 1), depots = new Map();
  for (let i = n - 1; i >= 0; i--) {
    const v = order[i], seen = new Set();
    let one = 1, two = 1, places = 1;
    for (const c of adj[v])
      if (c !== above[v]) {
        const d = down[c];
        one = (one + mix(d.one, 0x5bd1e995)) | 0;
        two = (two + mix(d.two, 0x1b873593)) | 0;
        if (!seen.has(d.key)) places += d.places;
        seen.add(d.key);
      }
    down[v] = { one, two, key: key(one, two), places };
  }
  for (const v of order) {
    const around = [];
    for (const c of adj[v]) if (c !== above[v]) around.push(down[c]);
    if (v !== 1) around.push(up[v]);
    const times = new Map();
    let one = 1, two = 1, total = 0;
    for (const d of around) {
      one = (one + mix(d.one, 0x5bd1e995)) | 0;
      two = (two + mix(d.two, 0x1b873593)) | 0;
      if (!times.has(d.key)) total += d.places;
      times.set(d.key, (times.get(d.key) || 0) + 1);
    }
    depots.set(key(one, two), total);
    for (const c of adj[v])
      if (c !== above[v]) {
        const d = down[c];
        const x = (one - mix(d.one, 0x5bd1e995)) | 0, y = (two - mix(d.two, 0x1b873593)) | 0;
        up[c] = { one: x, two: y, key: key(x, y), places: 1 + total - (times.get(d.key) === 1 ? d.places : 0) };
      }
  }
  let ways = 0;
  for (const places of depots.values()) ways += places;
  return ways;
}

const n = data[0];
const tracks = [];
for (let i = 0; i + 1 < n; i++) tracks.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(countChoices(n, tracks));
