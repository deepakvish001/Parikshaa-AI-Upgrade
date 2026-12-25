const lines = require("fs").readFileSync(0, "utf8").split("\n");

const PATH = /^[a-z][a-z0-9]*(\.[a-z][a-z0-9]*)*$/;
const FILTER = /^(upper|lower|pad:[0-9]{1,2}|or:[A-Za-z0-9]+)$/;

function lookUp(data, path) {
  let here = data;
  for (const key of path.split(".")) {
    if (typeof here !== "object" || !Object.prototype.hasOwnProperty.call(here, key)) return "";
    here = here[key];
  }
  return typeof here === "object" ? "" : String(here);
}

function render(template, data) {
  const next = once(template, data);
  return next === template ? next : render(next, data);
}
function once(template, data) {
  return template.replace(/\{\{([^{}]*)\}\}/g, (tag, inner) => {
    const [path, ...filters] = inner.split("|").map((piece) => piece.trim());
    if (!PATH.test(path)) return tag;
    if (!filters.every((f) => FILTER.test(f))) return tag;
    let text = lookUp(data, path);
    for (const f of filters) {
      if (f === "upper") text = text.toUpperCase();
      else if (f === "lower") text = text.toLowerCase();
      else if (f.startsWith("pad:")) text = text.padEnd(Number(f.slice(4)), ".");
      else if (text === "") text = f.slice(3);
    }
    return text;
  });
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
