const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const alphabet = data[0];
const n = Number(data[1]);
// Map each letter to the normal letter with the same rank, once per word. Then < on the mapped
// strings is the new dictionary order, prefix first included.
const normal = {};
for (let i = 0; i < 26; i++) normal[alphabet[i]] = String.fromCharCode(97 + i);
const rows = [];
for (let i = 0; i < n; i++) {
  const word = data[2 + i];
  let key = "";
  for (const c of word) key += normal[c];
  rows.push({ key, word });
}
rows.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
process.stdout.write(rows.map((r) => r.word).join("\n") + "\n");
