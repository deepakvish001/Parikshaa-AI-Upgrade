// Write the class Ticket here.
class Ticket {
  constructor(code, paise) {}
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [n, q] = lines[0].split(" ").map(Number);
const tickets = [];
for (let i = 1; i <= n; i++) {
  const [code, paise] = lines[i].split(" ");
  tickets.push(new Ticket(code, Number(paise)));
}
const out = [];
for (let i = 0; i < q; i++) {
  const [op, x, y] = lines[1 + n + i].split(" ");
  if (op === "top") {
    out.push(String(Math.max(...tickets)));
    continue;
  }
  const t = tickets[x - 1];
  const u = tickets[y - 1];
  if (op === "show") out.push(`${t}`);
  else if (op === "raw") out.push(t.toString());
  else if (op === "num") out.push(String(+t));
  else if (op === "tag") out.push("bus " + t);
  else if (op === "plate") out.push(t + u);
  else if (op === "diff") out.push(String(t - u));
  else if (op === "less") out.push(t < u ? "yes" : "no");
  else if (op === "row") out.push([t, u].join(" / "));
  else t.paise += Number(y);
}
console.log(out.join("\n"));
