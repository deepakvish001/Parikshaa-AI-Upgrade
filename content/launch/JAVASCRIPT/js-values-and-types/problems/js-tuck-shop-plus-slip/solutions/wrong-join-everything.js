function audit(parts) {
  let shown = parts[0];
  let total = Number(parts[0]);
  let turned = typeof shown === "string" ? 1 : 0;
  for (let i = 1; i < parts.length; i++) {
    shown = shown + parts[i];
    total += Number(parts[i]);
    if (turned === 0 && typeof shown === "string") turned = i + 1;
  }
  if (turned > 0) shown = parts.join("");
  return [shown, total, turned];
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const q = Number(lines[0]);
const out = [];
for (let i = 1; i <= q; i++) out.push(audit(JSON.parse(lines[i])).join(" "));
console.log(out.join("\n"));
