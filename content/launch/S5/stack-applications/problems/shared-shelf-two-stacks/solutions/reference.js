const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One shelf: an array a of cap slots shared by two stacks.
// Aman's books (side 0) fill a[0], a[1], ... from the left; his top book is a[sa - 1].
// Bilal's books (side 1) fill a[cap-1], a[cap-2], ... from the right; his top book is a[cap - sb].
let a = [];
let cap = 0;
let sa = 0;
let sb = 0;

function putBook(side, x) {
  if (sa + sb === cap) return false;
  if (side === 0) a[sa++] = x;
  else a[cap - 1 - sb++] = x;
  return true;
}

function takeBook(side) {
  if ((side === 0 ? sa : sb) === 0) return -1;
  if (side === 0) return a[--sa];
  sb--;
  return a[cap - 1 - sb];
}

cap = Number(data[0]);
const q = Number(data[1]);
a = new Array(cap).fill(0);
const out = [];
let i = 2;
for (let k = 0; k < q; k++) {
  const cmd = data[i];
  const side = data[i + 1] === "A" ? 0 : 1;
  i += 2;
  if (cmd === "put") {
    out.push(putBook(side, Number(data[i++])) ? "OK" : "FULL");
  } else {
    const x = takeBook(side);
    out.push(x === -1 ? "EMPTY" : String(x));
  }
}
process.stdout.write(out.join("\n") + "\n");
