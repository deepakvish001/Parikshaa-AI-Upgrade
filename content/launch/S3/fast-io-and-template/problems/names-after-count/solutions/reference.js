// Line 0 is n; lines 1..n are the full names.
const lines = require("fs").readFileSync(0, "utf8").split("\n");
const n = parseInt(lines[0], 10);
const groups = new Map();
for (let i = 1; i <= n; i++) {
  const name = lines[i];
  const surname = name.slice(name.lastIndexOf(" ") + 1);
  if (!groups.has(surname)) groups.set(surname, []);
  groups.get(surname).push(name);
}
const out = [];
for (const surname of [...groups.keys()].sort()) {
  const names = groups.get(surname);
  out.push(surname + " " + names.length);
  for (const s of names) out.push(s);
}
process.stdout.write(out.join("\n") + "\n");
