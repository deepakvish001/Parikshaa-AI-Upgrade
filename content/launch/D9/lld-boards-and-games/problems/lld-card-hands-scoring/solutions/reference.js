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
  #cards;
  constructor(cards) {
    this.#cards = [...cards];
  }
  draw() {
    return this.#cards.shift() ?? null;
  }
  putUnder(card) {
    this.#cards.push(card);
  }
  left() {
    return this.#cards.length;
  }
}

class Table {
  #hands;
  #deck;
  constructor(names, deck) {
    this.#hands = new Map(names.map((name) => [name, []]));
    this.#deck = deck;
  }
  deal(count) {
    if (this.#deck.left() < count * this.#hands.size) return false;
    for (let i = 0; i < count; i++) {
      for (const hand of this.#hands.values()) hand.push(this.#deck.draw());
    }
    return true;
  }
  swap(name, place) {
    const hand = this.#hands.get(name);
    if (place > hand.length || this.#deck.left() === 0) return false;
    const [old] = hand.splice(place - 1, 1);
    hand.push(this.#deck.draw());
    this.#deck.putUnder(old);
    return true;
  }
  hand(name) {
    return [...this.#hands.get(name)];
  }
  score(name, scoring) {
    return scoring.score(this.hand(name));
  }
  best(scoring) {
    const names = [...this.#hands.keys()];
    const points = names.map((name) => this.score(name, scoring));
    const most = Math.max(...points);
    return names.filter((_, i) => points[i] === most);
  }
}

class Pips extends Scoring {
  #limit;
  constructor(limit) {
    super();
    this.#limit = limit;
  }
  score(cards) {
    const total = cards.reduce((sum, card) => sum + Math.min(card.rank, 10), 0);
    return total <= this.#limit ? total : 0;
  }
}

class BestSuit extends Scoring {
  score(cards) {
    const sums = { c: 0, d: 0, h: 0, s: 0 };
    for (const card of cards) sums[card.suit] += card.rank;
    return Math.max(...Object.values(sums));
  }
}

class WithPairs extends Scoring {
  #inner;
  #bonus;
  constructor(inner, bonus) {
    super();
    this.#inner = inner;
    this.#bonus = bonus;
  }
  score(cards) {
    const held = new Map();
    for (const card of cards) held.set(card.rank, (held.get(card.rank) ?? 0) + 1);
    const pairs = [...held.values()].filter((times) => times >= 2).length;
    return this.#inner.score([...cards]) + pairs * this.#bonus;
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
