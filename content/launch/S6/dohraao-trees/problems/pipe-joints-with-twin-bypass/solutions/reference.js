const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestPipes(a, b) {
  let pipes = 0;
  while (a !== b) {
    const upA = Math.floor(a / 2);
    const upB = Math.floor(b / 2);
    if (upA === upB) return pipes + 1;
    if (a > b) a = upA;
    else b = upB;
    pipes++;
  }
  return pipes;
}

const answers = [];
for (let k = 0; k < data[0]; k++) answers.push(fewestPipes(data[1 + 2 * k], data[2 + 2 * k]));
console.log(answers.join("\n"));
