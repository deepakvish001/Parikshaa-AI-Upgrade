const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const out = [];
const log = (line) => out.push(line);
process.on("exit", () => process.stdout.write(out.join("\n") + "\n"));

async function ride(bus, route, log) {
  // TODO: your code here
}

function clock(i, m) {
  if (i > m) return;
  setTimeout(() => {
    log("minute " + i);
    clock(i + 1, m);
  }, 0);
}

const b = Number(data[0]);
clock(1, Number(data[1]));
for (let i = 0; i < b; i++) {
  ride(data[2 + 2 * i], data[3 + 2 * i], log).then(log);
}
log("flag down");
