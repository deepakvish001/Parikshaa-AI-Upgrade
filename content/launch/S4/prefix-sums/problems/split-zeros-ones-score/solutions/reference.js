const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
// Cut after p mangoes: zerosLeft = raw mangoes in s[1..p], onesRight = ripe ones after the cut.
let onesRight = 0;
for (let i = 0; i < n; i++) if (s[i] === "1") onesRight++;
let zerosLeft = 0, best = -1, bestCut = 0;
for (let p = 1; p < n; p++) {
  if (s[p - 1] === "0") zerosLeft++;
  else onesRight--;
  const score = zerosLeft + onesRight;
  if (score > best) { best = score; bestCut = p; }
}
process.stdout.write(best + " " + bestCut + "\n");
