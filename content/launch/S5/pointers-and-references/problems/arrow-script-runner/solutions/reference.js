const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Array pool: box i has val[i] and nxt[i]. Box 0 is never used, so 0 plays the role of null.
function runScript(cmds) {
  const val = [0], nxt = [0];
  const vars = new Map(); // variable name -> the box it points to (0 = null)
  const boxOf = (w) => (w === "null" ? 0 : vars.get(w));
  const out = [];
  for (const p of cmds) {
    if (p[0] === "print") {
      const vals = [];
      for (let box = boxOf(p[1]); box !== 0; box = nxt[box]) vals.push(val[box]);
      out.push(vals.length ? vals.join(" ") : "null");
    } else if (p[0].endsWith(".next")) {
      nxt[boxOf(p[0].slice(0, -5))] = boxOf(p[2]);
    } else if (p[0].endsWith(".val")) {
      val[boxOf(p[0].slice(0, -4))] = Number(p[2]);
    } else if (p[2] === "new") {
      val.push(Number(p[3]));
      nxt.push(0);
      vars.set(p[0], val.length - 1);
    } else if (p[2].endsWith(".next")) {
      vars.set(p[0], nxt[boxOf(p[2].slice(0, -5))]);
    } else {
      vars.set(p[0], boxOf(p[2]));
    }
  }
  return out;
}

// Split the words into commands: 2 words for print, 4 for "X = new V", else 3.
let pos = 0;
const m = Number(words[pos++]);
const cmds = [];
for (let i = 0; i < m; i++) {
  const w0 = words[pos++];
  if (w0 === "print") {
    cmds.push([w0, words[pos++]]);
    continue;
  }
  const eq = words[pos++], w2 = words[pos++];
  if (!w0.includes(".") && w2 === "new") cmds.push([w0, eq, w2, words[pos++]]);
  else cmds.push([w0, eq, w2]);
}
process.stdout.write(runScript(cmds).join("\n") + "\n");
