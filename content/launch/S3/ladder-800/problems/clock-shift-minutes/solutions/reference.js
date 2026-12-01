const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const DAY = 1440n;
const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const [hh, mm] = data[1 + 2 * k].split(":");
  // d can be 10^18 in size: a Number keeps only about 16 digits, so use BigInt.
  const d = BigInt(data[2 + 2 * k]);
  const now = BigInt(Number(hh) * 60 + Number(mm));
  const r = Number((((now + d) % DAY) + DAY) % DAY); // BigInt % can be negative too
  const h = Math.floor(r / 60), m = r % 60;
  out.push(String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0"));
}
process.stdout.write(out.join("\n") + "\n");
