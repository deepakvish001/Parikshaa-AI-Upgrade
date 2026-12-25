const lines = require("fs").readFileSync(0, "utf8").split("\n");

// Write render here: it returns the template with its tags filled.
function render(template, data) {
  return template;
}

const k = Number(lines[0]);
const data = {};
for (let i = 1; i <= k; i++) {
  const cut = lines[i].indexOf(" ");
  const path = cut < 0 ? lines[i] : lines[i].slice(0, cut);
  const value = cut < 0 ? "" : lines[i].slice(cut + 1);
  const keys = path.split(".");
  const last = keys.pop();
  let here = data;
  for (const key of keys) {
    if (!Object.prototype.hasOwnProperty.call(here, key)) here[key] = {};
    here = here[key];
  }
  here[last] = /^-?(0|[1-9][0-9]{0,8})$/.test(value) ? Number(value) : value;
}
const t = Number(lines[k + 1]);
const out = [];
for (let i = 0; i < t; i++) out.push(render(lines[k + 2 + i], data));
console.log(out.join("\n"));
