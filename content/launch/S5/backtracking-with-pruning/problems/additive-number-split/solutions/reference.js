const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// a and b are the last two numbers (BigInt: up to 30 digits, too big for a Number);
// the next one is forced: it must be a + b.
function follows(a, b, pos, s, parts) {
  const c = (a + b).toString();
  if (!s.startsWith(c, pos)) return false;
  parts.push(c);
  if (pos + c.length === s.length) return true;
  if (follows(b, a + b, pos + c.length, s, parts)) return true;
  parts.pop();
  return false;
}

// Returns the numbers of the first split in (length of first, length of second) order, or null.
function findSplit(s) {
  const n = s.length;
  for (let l1 = 1; l1 < n; l1++) {
    // No leading zeros: a longer first number than "0" can never start with 0.
    if (l1 > 1 && s[0] === "0") break;
    for (let l2 = 1; l2 < n - l1; l2++) {
      // Bound: the third number is at least as long as the longer of the first two.
      if (Math.max(l1, l2) > n - l1 - l2) break;
      if (l2 > 1 && s[l1] === "0") break;
      const parts = [s.slice(0, l1), s.slice(l1, l1 + l2)];
      if (follows(BigInt(parts[0]), BigInt(parts[1]), l1 + l2, s, parts)) return parts;
    }
  }
  return null;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const parts = findSplit(data[1 + q]);
  if (parts === null) out.push("NO");
  else out.push("YES", parts.join("+"));
}
process.stdout.write(out.join("\n") + "\n");
