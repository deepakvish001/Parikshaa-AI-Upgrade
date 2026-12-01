const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const A = "a".charCodeAt(0);

// Position 0..25, one step forward, and % 26 sends 'z' (25 + 1 = 26) back to 'a' (0).
function nextLetter(c) {
  const pos = c.charCodeAt(0) - A;
  return String.fromCharCode(A + ((pos + 1) % 26));
}

function shiftWord(s) {
  const res = [];
  for (const c of s) res.push(nextLetter(c));
  return res.join("");
}

process.stdout.write(shiftWord(data[0]) + "\n");
