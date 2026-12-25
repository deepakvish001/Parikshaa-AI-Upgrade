const data = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
const capacity = data[0], q = data[1];
const out = [];

const SEATS = capacity;
let onBoard = 0;

function board(k) {
  if (onBoard + k >= SEATS) return false;
  onBoard += k;
  return true;
}

function leave(k) {
  onBoard = Math.max(0, onBoard - k);
}

for (let i = 0; i < q; i++) {
  const kind = data[2 + 2 * i], k = data[3 + 2 * i];
  if (kind === 1) {
    const ok = board(k);
    out.push((ok ? "yes " : "no ") + onBoard);
  } else {
    if (kind === 2) leave(k);
    else onBoard = 0;
    out.push(String(onBoard));
  }
}
try {
  SEATS = SEATS + 1;
  out.push("open");
} catch (e) {
  out.push("locked");
}
console.log(out.join("\n"));
