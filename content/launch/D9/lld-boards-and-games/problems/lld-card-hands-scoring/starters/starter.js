class Card {
  constructor(rank, suit) {
    this.rank = rank;
    this.suit = suit;
  }
}

class Scoring {
  score(cards) {
    throw new Error("write score in your class");
  }
}

class Deck {
  constructor(cards) {} // TODO
  draw() {
    return null;
  }

  putUnder(card) {}
  left() {
    return 0;
  }
}

class Table {
  constructor(names, deck) {}
  deal(count) {
    return false;
  }

  swap(name, place) {
    return false;
  }

  hand(name) {
    return [];
  }

  score(name, scoring) {
    return 0;
  }

  best(scoring) {
    return [];
  }
}

class Pips extends Scoring {
  constructor(limit) {
    super();
  }

  score(cards) {
    return 0;
  }
}

class BestSuit extends Scoring {
  score(cards) {
    return 0;
  }
}

class WithPairs extends Scoring {
  constructor(inner, bonus) {
    super();
  }

  score(cards) {
    return 0;
  }
}

// ---- The program around your classes. ----
class Ends extends Scoring {
  score(cards) {
    cards.sort((a, b) => a.rank - b.rank);
    const points = cards.length ? cards[cards.length - 1].rank - cards[0].rank : 0;
    cards.length = 0;
    return points;
  }
}

function rule(words) {
  const [kind, number] = words;
  if (kind === "pips") return new Pips(Number(number));
  if (kind === "suit") return new BestSuit();
  if (kind === "ends") return new Ends();
  return new WithPairs(rule(words.slice(2)), Number(number));
}

const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const tables = new Map();
const decks = new Map();
for (const row of lines.slice(1)) {
  const [name, t, ...a] = row.trim().split(" ");
  const table = tables.get(t);
  if (name === "table") {
    const p = Number(a[0]);
    const cards = a.slice(p + 2).map((x) => new Card(Number(x.slice(0, -1)), x.slice(-1)));
    decks.set(t, new Deck(cards));
    tables.set(t, new Table(a.slice(1, p + 1), decks.get(t)));
    cards.length = 0;
  } else if (name === "deal") out.push(table.deal(Number(a[0])) ? "yes" : "no");
  else if (name === "swap") out.push(table.swap(a[0], Number(a[1])) ? "yes" : "no");
  else if (name === "hand") {
    const cards = table.hand(a[0]);
    out.push(cards.map((card) => card.rank + card.suit).join(" ") || "-");
    cards.length = 0;
  } else if (name === "left") out.push(decks.get(t).left());
  else if (name === "score") out.push(table.score(a[0], rule(a.slice(1))));
  else out.push(table.best(rule(a)).join(" "));
}

console.log(out.join("\n"));
