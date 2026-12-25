const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function meetingDays(n, roads, asks) {
  const never = 1000000000;
  const par = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  const link = new Array(n + 1).fill(never);
  const flip = new Array(n + 1).fill(0);
  const odd = new Array(n + 1).fill(never);
  for (let day = 1; day <= roads.length; day++) {
    let [u, v] = roads[day - 1];
    let cu = 0;
    let cv = 0;
    while (par[u] !== u) { cu ^= flip[u]; u = par[u]; }
    while (par[v] !== v) { cv ^= flip[v]; v = par[v]; }
    if (u === v) {
      if (cu === cv && odd[u] === never) odd[u] = day;
      continue;
    }
    if (size[u] < size[v]) [u, v] = [v, u];
    par[v] = u;
    size[u] += size[v];
    link[v] = day;
    flip[v] = cu ^ cv ^ 1;
    if (odd[v] !== never && odd[u] === never) odd[u] = day;
  }
  return asks.map(([x, y]) => {
    let a = x;
    let b = y;
    let ca = 0;
    let cb = 0;
    let joined = 0;
    while (a !== b) {
      if (link[a] < link[b]) { joined = link[a]; ca ^= flip[a]; a = par[a]; }
      else if (link[b] < never) { joined = link[b]; cb ^= flip[b]; b = par[b]; }
      else break;
    }
    if (a !== b) return -1;
    if (ca === cb) return joined;
    while (odd[a] === never && par[a] !== a) { joined = link[a]; a = par[a]; }
    return odd[a] === never ? -1 : Math.max(joined, odd[a]);
  });
}

const n = data[0];
const m = data[1];
const q = data[2];
const roads = [];
for (let i = 0; i < m; i++) roads.push([data[3 + 2 * i], data[4 + 2 * i]]);
const asks = [];
for (let i = 0; i < q; i++) asks.push([data[3 + 2 * m + 2 * i], data[4 + 2 * m + 2 * i]]);
console.log(meetingDays(n, roads, asks).join("\n"));
