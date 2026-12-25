function label(value) {
  const said = typeof value;
  let real = said;
  if (value === null) real = "null";
  else if (Array.isArray(value)) real = "array";
  return said + " " + real;
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const out = [];
for (let i = 1; i <= q; i++) {
  const text = lines[i].trim();
  let value;
  if (text === "undefined") value = undefined;
  else if (text === "function") value = function () {};
  else value = JSON.parse(text);
  out.push(label(value));
}
console.log(out.join("\n"));
