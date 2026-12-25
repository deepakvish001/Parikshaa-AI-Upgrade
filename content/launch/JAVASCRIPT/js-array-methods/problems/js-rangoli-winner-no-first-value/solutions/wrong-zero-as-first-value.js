const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
function champion(entries) {
  return entries.reduce((best, e) => (e.score > best.score ? e : best), { name: "none", score: 0 });
}
let p = 0;
const t = Number(data[p++]);
const out = [];
for (let i = 0; i < t; i++) {
  const k = Number(data[p++]);
  const list = [];
  for (let j = 0; j < k; j++) {
    list.push({ name: data[p], score: Number(data[p + 1]) });
    p += 2;
  }
  const register = { reduce: (fn, ...first) => list.reduce((a, b, j) => fn(a, b, j), ...first) };
  try {
    const w = champion(register);
    out.push(w.name + " " + w.score);
  } catch (error) {
    if (!(error instanceof TypeError)) throw error;
    out.push("no entry");
  }
}
console.log(out.join("\n"));
