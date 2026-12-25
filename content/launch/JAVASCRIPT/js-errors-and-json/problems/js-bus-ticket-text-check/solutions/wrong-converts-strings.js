const lines = require("fs").readFileSync(0, "utf8").split("\n");

function readTicket(text) {
  let value;
  try {
    value = JSON.parse(text);
  } catch {
    throw new Error("bad json");
  }
  if (value === null || typeof value !== "object" || Array.isArray(value)) throw new Error("not an object");
  const { name } = value;
  const seat = Number(value.seat);
  const fare = Number(value.fare);
  if (typeof name !== "string" || name.trim() === "") throw new Error("bad name");
  if (!Number.isInteger(seat) || seat < 1 || seat > 40) throw new Error("bad seat");
  if (!Number.isFinite(fare) || fare <= 0) throw new Error("bad fare");
  return { name: name.trim(), seat, fare };
}

const q = Number(lines[0]);
const out = [];
for (let i = 1; i <= q; i++) {
  try {
    out.push(JSON.stringify(readTicket(lines[i])));
  } catch (e) {
    out.push(e instanceof Error ? `rejected: ${e.message}` : "not an Error");
  }
}
console.log(out.join("\n"));
