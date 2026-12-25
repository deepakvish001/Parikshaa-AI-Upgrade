const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const out = [];
const log = (line) => out.push(line);
process.on("exit", () => process.stdout.write(out.join("\n") + "\n"));

async function boardBus(name, bags, log) {
  log(name + " steps in");
  for (let i = 1; i <= bags; i++) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    log(name + " bag " + i);
  }
  return name + " seated";
}

async function driver(t) {
  for (let i = 1; i <= t; i++) {
    await null;
    log("horn " + i);
  }
}

const n = Number(data[0]);
driver(Number(data[1]));
for (let i = 0; i < n; i++) {
  boardBus(data[2 + 2 * i], Number(data[3 + 2 * i]), log).then(log);
}
log("doors shut");
