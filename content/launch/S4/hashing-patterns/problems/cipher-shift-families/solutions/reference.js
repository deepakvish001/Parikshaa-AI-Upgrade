const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(words[0]);
const groups = new Map();   // signature -> how many words have it
for (let i = 1; i <= n; i++) {
  const w = words[i];
  const f = w.charCodeAt(0);
  let key = "";
  // shift every letter back by the first letter, so the word starts with 'a'
  for (let j = 0; j < w.length; j++) key += String.fromCharCode(97 + (((w.charCodeAt(j) - f) % 26) + 26) % 26);
  groups.set(key, (groups.get(key) || 0) + 1);
}
let largest = 0;
for (const c of groups.values()) largest = Math.max(largest, c);
process.stdout.write(groups.size + " " + largest + "\n");
