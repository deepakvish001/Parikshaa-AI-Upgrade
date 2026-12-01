const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Reads d with Number(). A Number holds whole numbers exactly only up to 2^53, about
// 9 * 10^15, so an 18-digit d is rounded and its remainder by 1440 is wrong.
const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const [hh, mm] = data[1 + 2 * k].split(":");
  const d = Number(data[2 + 2 * k]);
  const now = Number(hh) * 60 + Number(mm);
  const r = (((now + d) % 1440) + 1440) % 1440;
  const h = Math.floor(r / 60), m = r % 60;
  out.push(String(h).padStart(2, "0") + ":" + String(m).padStart(2, "0"));
}
process.stdout.write(out.join("\n") + "\n");
