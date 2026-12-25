const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const out = [];
const log = (text) => out.push(text);
process.on("exit", () => process.stdout.write(out.join("\n") + "\n"));

async function relay(line, i, log) {
  const { name, wait } = line[i];
  log(name + " out");
  for (let w = 0; w < wait; w++) await null;
  if (i === line.length - 1) return 1;
  const c = await relay(line, i + 1, log);
  log(name + " back " + c);
  return await (c + 1);
}

async function bell(r) {
  for (let i = 1; i <= r; i++) {
    await null;
    log("ring " + i);
  }
}

let at = 0;
const next = () => data[at++];
const h = Number(next());
bell(Number(next()));
for (let j = 0; j < h; j++) {
  const house = next();
  const line = Array.from({ length: Number(next()) }, () => ({ name: next(), wait: Number(next()) }));
  relay(line, 0, log).then((c) => log(house + " done " + c));
}
log("all sent");
