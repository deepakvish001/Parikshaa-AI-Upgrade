const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const out = [];
const log = (word) => out.push(word);
process.on("exit", () => process.stdout.write(out.join("\n") + "\n"));

function post(kind, word, log) {
  if (kind === "now") queueMicrotask(() => log(word));
  else if (kind === "soon") queueMicrotask(() => log(word));
  else setTimeout(() => log(word), 0);
}

function office(kind, word) {
  if (kind === "now") log(word);
  else if (kind === "soon") Promise.resolve().then(() => log(word));
  else setTimeout(log, 0, word);
}

const q = Number(data[0]);
for (let i = 0; i < q; i++) {
  const [who, kind, word] = data.slice(1 + 3 * i, 4 + 3 * i);
  if (who === "bus") post(kind, word, log);
  else office(kind, word);
}
log("bell");
