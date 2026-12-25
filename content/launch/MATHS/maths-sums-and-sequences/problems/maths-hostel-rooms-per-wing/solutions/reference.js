const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a has the students of the n wings. The answers can pass 2^53: return [rooms, emptyBeds] as BigInt.
function roomsNeeded(n, k, a) {
  const size = BigInt(k);
  let rooms = 0n;
  let students = 0n;
  for (let i = 0; i < n; i++) {
    const x = BigInt(a[i]);
    rooms += (x + size - 1n) / size;
    students += x;
  }
  return [rooms, rooms * size - students];
}

const [n, k] = data;
console.log(roomsNeeded(n, k, data.slice(2, 2 + n)).join(" "));
