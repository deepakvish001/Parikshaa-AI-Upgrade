class TokenCounter {
  static #one = null;
  #count = 0;
  static getInstance() {
    if (TokenCounter.#one === null) TokenCounter.#one = new TokenCounter();
    return TokenCounter.#one;
  }
  nextToken() {
    this.#count += 1;
    return this.#count;
  }
  given() {
    return this.#count;
  }
}

class Desk {
  #name;
  #last = 0;
  constructor(name) {
    this.#name = name;
  }
  callNext() {
    this.#last = TokenCounter.getInstance().nextToken();
    return `${this.#name}-${this.#last}`;
  }
  lastToken() {
    return this.#last;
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
