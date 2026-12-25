const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// nxt[0] is not used; offices are 1..n. queries is a list of pairs.
function firstMeeting(nxt, queries) {
  const up = [Int32Array.from(nxt)];
  for (let j = 1; j < 16; j++) {
    const half = up[j - 1];
    up.push(half.map((x) => half[x]));
  }
  return queries.map(([s, t]) => {
    if (s === t) return 0;
    let day = 0;
    for (let j = 15; j >= 0; j--) {
      if (up[j][s] !== up[j][t]) {
        s = up[j][s];
        t = up[j][t];
        day += 1 << j;
      }
    }
    return nxt[s] === nxt[t] ? day + 1 : -1;
  });
}

const n = data[0];
const q = data[1];
const nxt = [0, ...data.slice(2, n + 2)];
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[n + 2 + 2 * k], data[n + 3 + 2 * k]]);
console.log(firstMeeting(nxt, queries).join("\n"));
