const data = require("fs").readFileSync(0, "utf8").split("\n");
function mirrorCaption(text) {
  const mirrored = text
    .split(" ")
    .map((word) => word.split("").reverse().join(""))
    .join(" ");
  return [text.length, [...text].length, mirrored];
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) out.push(mirrorCaption(data[i]).join(" "));
console.log(out.join("\n"));
