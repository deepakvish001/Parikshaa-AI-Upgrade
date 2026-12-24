const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// action i flips the shutter between a[i] and b[i]. Return q numbers.
function loneRooms(n, a, b) {
  const isOpen = new Uint8Array((n + 1) * (n + 1));
  const count = new Int32Array(n + 1);
  const result = [];
  let lone = 0;
  for (let i = 0; i < a.length; i++) {
    const u = a[i], v = b[i];
    const change = isOpen[u * (n + 1) + v] ? -1 : 1;
    isOpen[u * (n + 1) + v] ^= 1;
    isOpen[v * (n + 1) + u] ^= 1;
    for (const room of [u, v]) {
      if (count[room] === 1) lone--;
      count[room] += change;
      if (count[room] === 1) lone++;
    }
    result.push(lone);
  }
  return result;
}

const n = data[0], q = data[1];
const a = [], b = [];
for (let i = 0; i < q; i++) {
  a.push(data[2 + 2 * i]);
  b.push(data[3 + 2 * i]);
}
console.log(loneRooms(n, a, b).join(" "));
