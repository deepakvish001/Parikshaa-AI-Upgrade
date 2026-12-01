const lines = require("fs").readFileSync(0, "utf8").split("\n");

// ref maps a variable name to the id of the box it points to; a name that is missing, or -1, is null.
// vals[id] is the number inside box id. Boxes are only ever added, never copied.
function runScript(script) {
  const ref = new Map();
  const vals = [];
  const boxOf = (name) => (ref.has(name) ? ref.get(name) : -1);
  const out = [];
  for (const line of script) {
    const p = line.trim().split(" ");
    if (p[0] === "print") {
      const box = boxOf(p[1]);
      out.push(box === -1 ? "null" : String(vals[box]));
    } else if (p[0] === "same") {
      // Same box? Compare the arrows (box ids), never the numbers inside.
      out.push(boxOf(p[1]) === boxOf(p[2]) ? "YES" : "NO");
    } else if (p[0].endsWith(".val")) {
      // Change the box: every name that points to it sees the new number.
      vals[boxOf(p[0].slice(0, -4))] = Number(p[2]);
    } else if (p[2] === "new") {
      // A brand-new box; only this one name moves to it.
      vals.push(Number(p[3]));
      ref.set(p[0], vals.length - 1);
    } else if (p[2] === "null") {
      ref.set(p[0], -1);
    } else {
      // Copy the arrow, not the box: both names now lead to one box.
      ref.set(p[0], boxOf(p[2]));
    }
  }
  return out;
}

const m = Number(lines[0]);
process.stdout.write(runScript(lines.slice(1, 1 + m)).join("\n") + "\n");
