const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// Half-degrees keep every angle a whole number.
const halfAngle = (hh, mm) => {
  const d = Math.abs(60 * (hh % 12) + mm - 12 * mm);
  return Math.min(d, 720 - d);
};
const show = (x) => String(Math.floor(x / 2)) + (x % 2 ? ".5" : "");
const parseAngle = (s) => (s.includes(".") ? 2 * Number(s.split(".")[0]) + 1 : 2 * Number(s));
const count = new Array(361).fill(0);
for (let h = 0; h < 24; h++) for (let m = 0; m < 60; m++) count[halfAngle(h, m)]++;
const q = Number(data[0]);
const out = [];
for (let i = 0; i < q; i++) {
  const kind = data[1 + 2 * i];
  const s = data[2 + 2 * i];
  if (kind === "T") out.push(show(halfAngle(Number(s.slice(0, 2)), Number(s.slice(3, 5)))));
  else out.push(String(count[parseAngle(s)]));
}
process.stdout.write(out.join("\n") + "\n");
