const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// nxt[u] is where tower u passes the ping (nxt[0] is unused). Each query is [a, b, d].
function meetTimes(n, nxt, queries) {
  const up = [Int32Array.from(nxt)];
  for (let j = 1; j < 30; j++) {
    const row = up[j - 1];
    up.push(row.map((x) => row[x]));
  }
  return queries.map(([a, b, d]) => {
    let u = a;
    let v = b;
    for (let j = 0; j < 30; j++) if ((d >> j) & 1) u = up[j][u];
    if (u === v) return d;
    if (up[16][u] !== up[16][v]) return -1;
    let extra = 0;
    for (let j = 15; j >= 0; j--) {
      if (up[j][u] !== up[j][v]) {
        u = up[j][u];
        v = up[j][v];
        extra += 1 << j;
      }
    }
    return d + extra + 1;
  });
}

const n = data[0];
const q = data[1];
const nxt = [0, ...data.slice(2, n + 2)];
const queries = [];
for (let i = 0; i < q; i++) queries.push(data.slice(n + 2 + 3 * i, n + 5 + 3 * i));
console.log(meetTimes(n, nxt, queries).join("\n"));
