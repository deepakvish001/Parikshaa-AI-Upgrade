const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corridor i goes from a[i] to b[i]. Return the sorted trap rooms.
function trapRooms(n, a, b) {
  const into = new Int32Array(n + 1), out = new Int32Array(n + 1);
  for (let i = 0; i < a.length; i++) {
    out[a[i]]++;
    into[b[i]]++;
  }
  const traps = [];
  for (let r = 1; r <= n; r++) if (into[r] > 0 && out[r] === 0) traps.push(r);
  return traps;
}

const n = data[0], m = data[1];
const a = [], b = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
const traps = trapRooms(n, a, b);
console.log(traps.length);
if (traps.length) console.log(traps.join(" "));
