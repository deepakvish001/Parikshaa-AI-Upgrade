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

class Pipeline extends Handler {
  constructor(end) {
    super(); // TODO
  }

  use(filter) {}
  handle(request) {
    return "";
  }
}

class Guard extends Filter {
  constructor(start) {
    super();
  }

  apply(request, next) {
    return "";
  }
}

class Rename extends Filter {
  constructor(from, to) {
    super();
  }

  apply(request, next) {
    return "";
  }
}

class Memory extends Filter {
  apply(request, next) {
    return "";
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
