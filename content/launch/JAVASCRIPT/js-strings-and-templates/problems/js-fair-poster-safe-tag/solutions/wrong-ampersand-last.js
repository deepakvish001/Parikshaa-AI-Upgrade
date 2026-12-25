const data = require("fs").readFileSync(0, "utf8").split("\n");
const ENTITY = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeText = (v) => String(v).replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#39;").replaceAll("&", "&amp;");

function safe(strings, ...values) {
  let out = strings[0];
  values.forEach((v, i) => {
    out += Array.isArray(v) ? v.map(escapeText).join(", ") : escapeText(v);
    out += strings[i + 1];
  });
  return out;
}

const q = Number(data[0]);
const out = [];
for (let i = 1; i <= q; i++) {
  const [kind, ...v] = data[i].split("|");
  if (kind === "1") out.push(safe`<h1>${v[0]}</h1>`);
  else if (kind === "2") out.push(safe`<p title="${v[0]}">${v[1]} - Rs ${Number(v[2])}</p>`);
  else if (kind === "3") out.push(safe`<ul><li>${v}</li></ul>`);
  else if (kind === "4") out.push(safe`${v[0]}${v[1]}`);
  else out.push(safe`<b>open & free</b>`);
}
console.log(out.join("\n"));
