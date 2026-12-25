const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let at = 0;
const next = () => data[at++];

// lines[i] lists the stations of line i, walkways is a list of [u, v]. Return the count.
function spareHops(n, lines, walkways) {
  const k = lines.length;
  const line = new Int32Array(n + 1), place = new Int32Array(n + 1), waiting = new Int32Array(n + 1);
  const lists = () => Array.from({ length: n + 1 }, () => []);
  const into = lists(), out = lists(), ends = lists();
  const add = (u, v) => {
    out[u].push(v);
    into[v].push(u);
    waiting[v]++;
  };
  lines.forEach((stations, i) =>
    stations.forEach((v, j) => {
      line[v] = i;
      place[v] = j;
      if (j) add(stations[j - 1], v);
    }),
  );
  for (const [u, v] of walkways) add(u, v);
  const order = [];
  for (let v = 1; v <= n; v++) if (waiting[v] === 0) order.push(v);
  for (let i = 0; i < order.length; i++) {
    for (const v of out[order[i]]) if (--waiting[v] === 0) order.push(v);
  }
  for (const v of order) for (const u of into[v]) ends[u].push(v);
  const far = n + 1, first = new Int32Array((n + 1) * k).fill(far);
  let spare = 0;
  for (let i = n - 1; i >= 0; i--) {
    const u = order[i], base = u * k;
    for (const v of ends[u]) {
      if (first[base + line[v]] <= place[v]) {
        spare++;
        continue;
      }
      for (let j = 0; j < k; j++) if (first[v * k + j] < first[base + j]) first[base + j] = first[v * k + j];
    }
    first[base + line[u]] = place[u];
  }
  return spare;
}

const n = next(), k = next(), m = next();
const lines = [], walkways = [];
for (let i = 0; i < k; i++) {
  const stations = new Array(next());
  for (let j = 0; j < stations.length; j++) stations[j] = next();
  lines.push(stations);
}
for (let i = 0; i < m; i++) walkways.push([next(), next()]);
console.log(spareHops(n, lines, walkways));
