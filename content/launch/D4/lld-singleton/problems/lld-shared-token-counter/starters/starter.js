class TokenCounter {
  static getInstance() {
    return new TokenCounter(); // TODO
  }

  nextToken() {
    return 0;
  }

  given() {
    return 0;
  }
}

class Desk {
  constructor(name) {}
  callNext() {
    return "";
  }

  lastToken() {
    return 0;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const desks = new Map();
for (const row of rows.slice(1)) {
  const [name, desk] = row.trim().split(" ");
  if (name === "kiosk") out.push(TokenCounter.getInstance().nextToken());
  else if (name === "given") out.push(TokenCounter.getInstance().given());
  else {
    if (name === "open" || !desks.has(desk)) desks.set(desk, new Desk(desk));
    if (name === "call") out.push(desks.get(desk).callNext());
    else if (name === "last") out.push(desks.get(desk).lastToken());
  }
}

console.log(out.join("\n"));
