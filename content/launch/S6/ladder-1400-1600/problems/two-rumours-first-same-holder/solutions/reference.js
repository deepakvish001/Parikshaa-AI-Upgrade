const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// nxt[i] is who member i forwards to, i = 1..n. Return one answer per [a, b].
function meetMinutes(n, nxt, queries) {
  const up = [Int32Array.from(nxt)];
  for (let k = 1; k < 17; k++) {
    const last = up[k - 1];
    up.push(last.map((x) => last[x]));
  }
  return queries.map(([a, b]) => {
    if (a === b) return 0;
    let t = 0;
    for (let k = 16; k >= 0; k--)
      if (up[k][a] !== up[k][b]) {
        a = up[k][a];
        b = up[k][b];
        t += 1 << k;
      }
    return nxt[a] === nxt[b] ? t + 1 : -1;
  });
}

const [n, q] = data;
const nxt = [0, ...data.slice(2, n + 2)];
const queries = [];
for (let j = 0; j < q; j++) queries.push([data[n + 2 + 2 * j], data[n + 3 + 2 * j]]);
console.log(meetMinutes(n, nxt, queries).join("\n"));
