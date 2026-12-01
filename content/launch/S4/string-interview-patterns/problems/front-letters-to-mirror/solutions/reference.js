const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
function mirrorPrefix(len) {   // is s[0..len-1] a mirror?
  let a = 0, b = len - 1;
  while (a < b && s.charCodeAt(a) === s.charCodeAt(b)) { a++; b--; }
  return a >= b;
}
let p = 1;
for (let L = n; L >= 1; L--) {
  if (mirrorPrefix(L)) { p = L; break; }
}
const front = s.slice(p).split("").reverse().join("");   // s[p..n-1] reversed
process.stdout.write((n - p) + "\n" + front + s + "\n");
