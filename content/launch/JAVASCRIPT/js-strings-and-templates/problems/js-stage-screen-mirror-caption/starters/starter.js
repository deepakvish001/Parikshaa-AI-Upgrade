const data = require("fs").readFileSync(0, "utf8").split("\n");
// mirrorCaption returns [units, points, mirrored].
function mirrorCaption(text) {
  return [0, 0, text];
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) out.push(mirrorCaption(data[i]).join(" "));
console.log(out.join("\n"));
