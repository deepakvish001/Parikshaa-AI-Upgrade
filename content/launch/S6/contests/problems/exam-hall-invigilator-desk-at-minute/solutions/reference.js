const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Aisle i joins desks a[i] and b[i]. t is a BigInt. Return the possible desks in increasing order.
function possibleDesks(n, s, t, a, b) {
  const near = [];
  for (let v = 0; v <= n; v++) near.push([]);
  for (let i = 0; i < a.length; i++) {
    near[a[i]].push(b[i]);
    near[b[i]].push(a[i]);
  }
  if (t > 0n && near[s].length === 0) return [];
  const best = [new Int32Array(n + 1).fill(-1), new Int32Array(n + 1).fill(-1)];
  best[0][s] = 0;
  const queue = [[s, 0]];
  for (let head = 0; head < queue.length; head++) {
    const [v, odd] = queue[head];
    const steps = best[odd][v] + 1;
    for (const u of near[v])
      if (best[1 - odd][u] < 0) {
        best[1 - odd][u] = steps;
        queue.push([u, 1 - odd]);
      }
  }
  const wanted = best[Number(t % 2n)];
  const limit = Number(t);
  const result = [];
  for (let v = 1; v <= n; v++) if (wanted[v] >= 0 && wanted[v] <= limit) result.push(v);
  return result;
}

const n = Number(data[0]);
const m = Number(data[1]);
const s = Number(data[2]);
const t = BigInt(data[3]);
const a = [];
const b = [];
for (let i = 0; i < m; i++) {
  a.push(Number(data[4 + 2 * i]));
  b.push(Number(data[5 + 2 * i]));
}
const desks = possibleDesks(n, s, t, a, b);
console.log(desks.length);
if (desks.length > 0) console.log(desks.join(" "));
