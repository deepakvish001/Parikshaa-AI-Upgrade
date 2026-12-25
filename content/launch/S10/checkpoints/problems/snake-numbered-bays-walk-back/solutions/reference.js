const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function walkSteps(w, queries) {
  return queries.map(([x, y]) => {
    const r1 = Math.floor((x - 1) / w), r2 = Math.floor((y - 1) / w);
    let c1 = (x - 1) % w, c2 = (y - 1) % w;
    c1 = r1 % 2 ? w - c1 : c1 + 1;
    c2 = r2 % 2 ? w - c2 : c2 + 1;
    if (r1 === r2) return Math.abs(c1 - c2);
    return Math.abs(r1 - r2) + Math.min(c1 + c2, 2 * (w + 1) - c1 - c2);
  });
}

const queries = [];
for (let i = 0; i < data[1]; i++) queries.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(walkSteps(data[0], queries).join("\n"));
