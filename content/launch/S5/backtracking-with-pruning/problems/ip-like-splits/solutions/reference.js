const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// part: how many numbers are placed already; pos: where the next number starts.
function place(part, pos, s, cur, found) {
  const n = s.length;
  if (part === 4) {
    // Base case: four numbers; a code only if every digit is used.
    if (pos === n) found.push(cur.join("."));
    return;
  }
  const left = 4 - part;
  const rest = n - pos;
  // Prune: every number left needs 1 to 3 digits.
  if (rest < left || rest > 3 * left) return;
  for (let size = 1; size <= 3; size++) {
    if (pos + size > n) break;
    const piece = s.slice(pos, pos + size);
    // No leading zeros: after a 0, a longer piece also starts with 0.
    if (size > 1 && piece[0] === "0") break;
    // At most 255: a longer piece is even bigger.
    if (Number(piece) > 255) break;
    cur.push(piece);
    place(part + 1, pos + size, s, cur, found);
    cur.pop();
  }
}

function findCodes(s) {
  const found = [];
  place(0, 0, s, [], found);
  return found;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const found = findCodes(data[1 + q]);
  for (const c of found) out.push(c);
  out.push(String(found.length));
}
process.stdout.write(out.join("\n") + "\n");
