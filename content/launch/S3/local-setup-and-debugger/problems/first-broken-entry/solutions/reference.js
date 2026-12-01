// Check every rule BEFORE changing anything; Map.has() only reads. Balances reach 10^14, below
// 2^53, so a Number is exact. Account numbers are sorted with a numeric comparator.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const n = Number(data[p++]);
const bal = new Map();

function allowed(op, x, y, v) {
  if (op === "O") return !bal.has(x);
  if (op === "D") return bal.has(x);
  if (op === "W") return bal.has(x) && bal.get(x) >= v;
  return bal.has(x) && bal.has(y) && x !== y && bal.get(x) >= v;
}

function apply(op, x, y, v) {
  if (op === "O") bal.set(x, 0);
  else if (op === "D") bal.set(x, bal.get(x) + v);
  else if (op === "W") bal.set(x, bal.get(x) - v);
  else {
    bal.set(x, bal.get(x) - v);
    bal.set(y, bal.get(y) + v);
  }
}

let first = 0;
for (let i = 1; i <= n; i++) {
  const op = data[p++];
  const x = Number(data[p++]);
  let y = 0, v = 0;
  if (op === "T") {
    y = Number(data[p++]);
    v = Number(data[p++]);
  } else if (op !== "O") {
    v = Number(data[p++]);
  }
  if (allowed(op, x, y, v)) apply(op, x, y, v);
  else if (first === 0) first = i;
}
const out = [first === 0 ? "ALL OK" : "BROKEN " + first, String(bal.size)];
for (const x of [...bal.keys()].sort((a, b) => a - b)) out.push(x + " " + bal.get(x));
process.stdout.write(out.join("\n") + "\n");
