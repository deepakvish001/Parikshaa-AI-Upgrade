const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function stillLit(n, corridors, offices) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [u, v] of corridors) {
    near[u].push(v);
    near[v].push(u);
  }
  const office = new Uint8Array(n + 1);
  for (const room of offices) office[room] = 1;
  const cnt = near.map((x) => x.length);
  const off = new Uint8Array(n + 1);
  const ready = [];
  for (let r = 1; r <= n; r++) if (!office[r] && cnt[r] <= 1) ready.push(r);
  let rooms = n;
  let halls = corridors.length;
  for (let i = 0; i < ready.length; i++) {
    const room = ready[i];
    off[room] = 1;
    rooms--;
    halls -= cnt[room];
    for (const x of near[room]) {
      if (!off[x]) {
        cnt[x]--;
        if (cnt[x] === 1 && !office[x]) ready.push(x);
      }
    }
  }
  return [rooms, halls];
}

const [n, m, k] = data;
const offices = data.slice(3, 3 + k);
const corridors = [];
for (let i = 0; i < m; i++) corridors.push([data[3 + k + 2 * i], data[4 + k + 2 * i]]);
console.log(stillLit(n, corridors, offices).join(" "));
