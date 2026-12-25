const data = require("fs").readFileSync(0, "utf8").split("\n");
function fillBanner(template, values) {
  for (const [name, words] of values) template = template.replaceAll("{" + name + "}", words);
  return template;
}

let at = 0;
const m = Number(data[at++]);
const values = new Map();
for (let i = 0; i < m; i++) {
  const row = data[at++];
  const gap = row.indexOf(" ");
  values.set(row.slice(0, gap), row.slice(gap + 1));
}
const t = Number(data[at++]);
const out = [];
for (let i = 0; i < t; i++) out.push(fillBanner(data[at++], values));
console.log(out.join("\n"));
