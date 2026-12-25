const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const out = [];
process.once("beforeExit", () => process.stdout.write(out.join("\n") + "\n"));

async function serveQueue(slips, store) {
  const served = [];
  for (const { med, qty } of slips) {
    const left = await store.read(med);
    if (left >= qty) {
      await store.write(med, left - qty);
      served.push(true);
    } else served.push(false);
  }
  return served;
}

let pos = 0;
const next = () => data[pos++];
const m = Number(next()), n = Number(next());
const stock = new Map();
for (let i = 0; i < m; i++) {
  const med = next();
  stock.set(med, Number(next()));
}
const slips = [];
for (let i = 0; i < n; i++) {
  const med = next();
  slips.push({ med, qty: Number(next()) });
}

const waiting = [];
let openWrites = 0;
const later = (job) => new Promise((resolve) => waiting.push(() => resolve(job())));
const store = {
  read: (med) => later(() => stock.get(med)),
  write: (med, left) => {
    openWrites++;
    return later(() => {
      openWrites--;
      stock.set(med, left);
    });
  },
};
// The register finishes the newest waiting call first.
function step() {
  if (waiting.length === 0) return;
  waiting.pop()();
  setImmediate(step);
}

serveQueue(slips, store).then((served) => {
  for (const ok of served) out.push(ok ? "yes" : "no");
  out.push(["stock:", ...stock.values()].join(" "));
  out.push("open writes: " + openWrites);
});
setImmediate(step);
