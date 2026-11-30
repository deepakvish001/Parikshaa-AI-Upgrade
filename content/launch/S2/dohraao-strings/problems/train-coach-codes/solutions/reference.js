const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// One letter names the class. G only ever starts GN.
function className(letter) {
  if (letter === "S") return "SLEEPER";
  if (letter === "B") return "AC3";
  if (letter === "A") return "AC2";
  if (letter === "H") return "FIRST";
  return "GENERAL";
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
  const code = data[i];
  const start = code[0] === "G" ? 2 : 1;
  let num = 0;
  for (let j = start; j < code.length; j++) num = num * 10 + (code.charCodeAt(j) - 48);
  out.push(className(code[0]) + " " + num);
}
process.stdout.write(out.join("\n") + "\n");
