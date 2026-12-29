class BookWalk {
  hasNext() {
    return false; // TODO
  }

  next() {
    return "none";
  }

  restart() {}
  fork() {
    return new BookWalk();
  }
}

class Bookshelf {
  add(title) {} // TODO
  walk() {
    return new BookWalk();
  }
}

// ---- The program around your classes. ----
function pairs(shelf) {
  const found = [];
  const first = shelf.walk();
  while (first.hasNext()) {
    const title = first.next();
    const second = first.fork();
    while (second.hasNext()) found.push(title + "+" + second.next());
  }

  return found.join(" ") || "-";
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const shelves = new Map();
const walks = new Map();
const shelfOf = (name) => {
  if (!shelves.has(name)) shelves.set(name, new Bookshelf());
  return shelves.get(name);
};

for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "add") shelfOf(a).add(b);
  else if (name === "walk") walks.set(a, shelfOf(b).walk());
  else if (name === "more") out.push(walks.get(a).hasNext() ? "yes" : "no");
  else if (name === "next") out.push(walks.get(a).next());
  else if (name === "restart") walks.get(a).restart();
  else if (name === "fork") walks.set(b, walks.get(a).fork());
  else out.push(pairs(shelfOf(a)));
}

console.log(out.join("\n"));
