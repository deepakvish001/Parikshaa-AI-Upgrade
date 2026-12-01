// Strings in JavaScript cannot be changed in place, so the letters go into an array first.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const t = data[1].split("");
let changes = 0;
for (let i = 0; i < Math.floor(n / 2); i++) {
  const j = n - 1 - i;
  if (t[i] !== t[j]) {
    const c = t[i] < t[j] ? t[i] : t[j];
    t[i] = c;
    t[j] = c;
    changes++;
  }
}
process.stdout.write(changes + "\n" + t.join("") + "\n");
