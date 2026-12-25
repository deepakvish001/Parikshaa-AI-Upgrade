const lines = require("fs").readFileSync(0, "utf8").split("\n");

class Desk {
  run(words, stamp) {
    // TODO: your code here
    return "";
  }
}

const desk = new Desk();
const out = [];
for (let i = 1; i <= Number(lines[0]); i++) out.push(desk.run(lines[i].trim().split(" "), i));
console.log(out.join("\n"));
