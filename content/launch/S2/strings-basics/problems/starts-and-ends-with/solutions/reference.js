const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A piece longer than the word can never fit, so check the length first.
function startsWith(w, p) {
  const n = w.length, m = p.length;
  if (m > n) return false;
  return w.substring(0, m) === p;
}

// The last m characters of w start at index n - m.
function endsWith(w, p) {
  const n = w.length, m = p.length;
  if (m > n) return false;
  return w.substring(n - m) === p;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const w = data[1 + 2 * k], p = data[2 + 2 * k];
  const a = startsWith(w, p), b = endsWith(w, p);
  out.push(a && b ? "BOTH" : a ? "START" : b ? "END" : "NONE");
}
process.stdout.write(out.join("\n") + "\n");
