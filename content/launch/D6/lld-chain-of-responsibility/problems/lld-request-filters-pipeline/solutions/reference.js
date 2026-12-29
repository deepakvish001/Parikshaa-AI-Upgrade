class Request {
  constructor(user, path) {
    this.user = user;
    this.path = path;
  }
}

class Handler {
  handle(request) {
    throw new Error("write handle in your class");
  }
}

class Filter {
  apply(request, next) {
    throw new Error("write apply in your class");
  }
}

class Step extends Handler {
  #filters;
  #place;
  #end;
  constructor(filters, place, end) {
    super();
    this.#filters = filters;
    this.#place = place;
    this.#end = end;
  }
  handle(request) {
    if (this.#place === this.#filters.length) return this.#end.handle(request);
    const rest = new Step(this.#filters, this.#place + 1, this.#end);
    return this.#filters[this.#place].apply(request, rest);
  }
}

class Pipeline extends Handler {
  #end;
  #filters = [];
  constructor(end) {
    super();
    this.#end = end;
  }
  use(filter) {
    this.#filters.push(filter);
  }
  handle(request) {
    return new Step(this.#filters, 0, this.#end).handle(request);
  }
}

class Guard extends Filter {
  #start;
  constructor(start) {
    super();
    this.#start = start;
  }
  apply(request, next) {
    if (request.user === "guest" && request.path.startsWith(this.#start)) return "401";
    return next.handle(request);
  }
}

class Rename extends Filter {
  #from;
  #to;
  constructor(from, to) {
    super();
    this.#from = from;
    this.#to = to;
  }
  apply(request, next) {
    return next.handle(request.path === this.#from ? new Request(request.user, this.#to) : request);
  }
}

class Memory extends Filter {
  #known = new Map();
  apply(request, next) {
    const key = `${request.user} ${request.path}`;
    if (this.#known.has(key)) return this.#known.get(key);
    const answer = next.handle(request);
    if (answer.startsWith("200")) this.#known.set(key, answer);
    return answer;
  }
}

// ---- The program around your classes. ----
class Desk extends Handler {
  constructor(k) {
    super();
    this.k = k;
    this.calls = 0;
  }
  handle(request) {
    this.calls++;
    if (this.k > 0 && this.calls % this.k === 0) return `503 ${this.calls}`;
    return `200 ${request.user} ${request.path} ${this.calls}`;
  }
}

class Retry extends Filter {
  apply(request, next) {
    const answer = next.handle(request);
    return answer.startsWith("503") ? next.handle(request) : answer;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const pipes = new Map();
const filters = new Map();
let request = null;
for (const row of rows.slice(1)) {
  const [word, a, b, c] = row.trim().split(" ");
  if (word === "pipe") pipes.set(a, new Pipeline(new Desk(Number(b))));
  else if (word === "over") pipes.set(a, new Pipeline(pipes.get(b)));
  else if (word === "guard") filters.set(a, new Guard(b));
  else if (word === "rename") filters.set(a, new Rename(b, c));
  else if (word === "memory") filters.set(a, new Memory());
  else if (word === "retry") filters.set(a, new Retry());
  else if (word === "use") pipes.get(a).use(filters.get(b));
  else if (word === "ask") request = new Request(a, b);
  else out.push(word === "send" ? pipes.get(a).handle(request) : request.path);
}
console.log(out.join("\n"));
