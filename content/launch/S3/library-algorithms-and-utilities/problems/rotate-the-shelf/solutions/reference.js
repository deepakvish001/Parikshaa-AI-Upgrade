// Slices do the rotations; a reversed slice is written back for rev. k is reduced mod n first.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
let shelf = data.slice(2, 2 + n).map(Number);
let pos = 2 + n;
for (let j = 0; j < q; j++) {
  const op = data[pos];
  if (op === "rev") {
    const l = Number(data[pos + 1]);
    const r = Number(data[pos + 2]);
    pos += 3;
    const part = shelf.slice(l - 1, r).reverse();
    for (let i = 0; i < part.length; i++) shelf[l - 1 + i] = part[i];
  } else {
    const k = Number(data[pos + 1]) % n;
    pos += 2;
    const s = op === "rotl" ? k : (n - k) % n;
    shelf = shelf.slice(s).concat(shelf.slice(0, s));
  }
}
process.stdout.write(shelf.join(" ") + "\n");
