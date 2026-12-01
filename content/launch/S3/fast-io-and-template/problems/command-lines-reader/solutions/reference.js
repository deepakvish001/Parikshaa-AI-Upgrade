// Read all of stdin and split it into LINES, not tokens: a note's text has spaces, and only the
// line knows where it ends. A blank line (empty or only spaces) is skipped. A total stays below
// 2 * 10^14 < 2^53, so a Number is exact.
const lines = require("fs").readFileSync(0, "utf8").split("\n");
const m = Number(lines[0]);
const stats = new Map(); // name -> [count, total, best]
const notes = new Map();
const out = [];
let done = 0;
for (let i = 1; done < m; i++) {
  const line = lines[i];
  if (line.trim() === "") continue;
  done++;
  const sp = line.indexOf(" ");
  const cmd = line.slice(0, sp);
  const rest = line.slice(sp + 1);
  if (cmd === "note") {
    const sp2 = rest.indexOf(" ");
    notes.set(rest.slice(0, sp2), rest.slice(sp2 + 1));
  } else if (cmd === "add") {
    const parts = rest.split(" ");
    if (!stats.has(parts[0])) stats.set(parts[0], [0, 0, 0]);
    const s = stats.get(parts[0]);
    const k = Number(parts[1]);
    for (let j = 2; j < 2 + k; j++) {
      const a = Number(parts[j]);
      if (s[0] === 0 || a > s[2]) s[2] = a;
      s[0]++;
      s[1] += a;
    }
  } else if (cmd === "sum") {
    const s = stats.get(rest);
    out.push(String(s ? s[1] : 0));
  } else if (cmd === "max") {
    const s = stats.get(rest);
    out.push(!s || s[0] === 0 ? "EMPTY" : String(s[2]));
  } else {
    out.push(notes.has(rest) ? notes.get(rest) : "NO NOTE");
  }
}
process.stdout.write(out.join("\n") + "\n");
