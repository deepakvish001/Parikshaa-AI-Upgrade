const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Two indices, one per log. Always write the earlier line; on equal times the first log goes first.
function mergeLogs(a, b) {
  const merged = [];
  let i = 0;
  let j = 0;
  while (i < a.length && j < b.length) {
    if (a[i].slice(0, 5) <= b[j].slice(0, 5)) merged.push(a[i++]);
    else merged.push(b[j++]);
  }
  while (i < a.length) merged.push(a[i++]);
  while (j < b.length) merged.push(b[j++]);
  return merged;
}

const [n, m] = lines[0].trim().split(/\s+/).map(Number);
const a = lines.slice(1, n + 1);
const b = lines.slice(n + 1, n + m + 1);
process.stdout.write(mergeLogs(a, b).join("\n") + "\n");
