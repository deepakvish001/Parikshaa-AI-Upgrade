const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function playRow(q, commands) {
  const row = new Array(2 * q + 1);
  let head = q;
  let tail = q;
  let turned = false;
  const said = [];
  for (let i = 0; i < q; i++) {
    const [kind, x] = commands[i];
    if (kind === "A") {
      if (turned) row[--head] = x;
      else row[tail++] = x;
    } else if (kind === "F") turned = !turned;
    else if (head === tail) said.push(-1);
    else said.push(turned ? row[--tail] : row[head++]);
  }
  return said;
}

const q = Number(data[0]);
const commands = [];
for (let i = 0, at = 1; i < q; i++) {
  if (data[at] === "A") {
    commands.push(["A", Number(data[at + 1])]);
    at += 2;
  } else commands.push([data[at++], 0]);
}
console.log(playRow(q, commands).join("\n"));
