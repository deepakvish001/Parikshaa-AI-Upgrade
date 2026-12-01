// r * c reaches 10^18, far past 2^53, so a Number product would be rounded.
// BigInt keeps every area and every total exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const q = Number(data[pos++]);
const out = [];
for (let box = 0; box < q; box++) {
  const k = Number(data[pos++]);
  let need = 0n;
  for (let j = 0; j < k; j++) {
    const r = BigInt(data[pos++]);
    const c = BigInt(data[pos++]);
    need += r * c - 1n;
  }
  out.push(`${need} ${need}`);
}
process.stdout.write(out.join("\n") + "\n");
