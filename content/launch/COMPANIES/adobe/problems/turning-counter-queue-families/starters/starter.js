const data = require("fs").readFileSync(0, "utf8").split("\n");

class TicketLine {
  constructor() {
    // your own fields
  }

  join(name, k) {
    return 0;
  }

  serve(k) {
    return "";
  }

  quit(k) {
    return 0;
  }

  turn() {
    return "";
  }

  front() {
    return "";
  }
}

const line = new TicketLine();
const out = [];
for (let i = 1; i <= Number(data[0]); i++) {
  const parts = data[i].trim().split(/\s+/);
  if (parts[0] === "JOIN") out.push(String(line.join(parts[1], Number(parts[2]))));
  else if (parts[0] === "SERVE") out.push(line.serve(Number(parts[1])) || "NOT ENOUGH");
  else if (parts[0] === "QUIT") {
    const left = line.quit(Number(parts[1]));
    out.push(left < 0 ? "NOT ENOUGH" : String(left));
  } else if (parts[0] === "TURN") out.push(line.turn());
  else out.push(line.front());
}
console.log(out.join("\n"));
