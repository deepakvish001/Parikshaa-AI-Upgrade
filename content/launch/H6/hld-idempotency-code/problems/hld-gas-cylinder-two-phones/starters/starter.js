class Desk {
  constructor(store, lease) {
    this.store = store;
    this.lease = lease;
  }

  begin(now, key) {
    // TODO: done, wait or run?
    return ["wait", 0];
  }

  finish(key, n, answer) {
    return false;
  }
}

// ---- The program around your class. ----
class Store {
  constructor() {
    this.values = new Map();
    this.meanwhile = null;
  }

  get(key) {
    return JSON.parse(this.values.get(key) ?? "null");
  }

  swap(key, old, next) {
    this.otherServer();
    if ((this.values.get(key) ?? "null") !== JSON.stringify(old)) return false;
    this.values.set(key, JSON.stringify(next));
    return true;
  }

  otherServer() {
    const act = this.meanwhile;
    this.meanwhile = null;
    act?.();
  }
}

function main() {
  const [, settings, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [servers, lease] = settings.split(" ").map(Number);
  const store = new Store();
  const desks = Array.from({ length: servers + 1 }, () => new Desk(store, lease));
  const owner = new Map(); // of each run that has not finished
  const begin = (now, key, server, to) => {
    const [word, value] = desks[server].begin(now, key);
    if (word === "run") owner.set(`${key} ${value}`, desks[server]);
    to.push(word === "wait" ? `${server} wait` : `${server} ${word} ${value}`);
  };

  const out = [];
  for (const line of lines) {
    const [kind, time, key, ...w] = line.split(" ");
    const now = Number(time);
    const second = [];
    if (kind === "race" || kind === "late") store.meanwhile = () => begin(now, key, Number(w.at(-1)), second);
    if (kind === "begin" || kind === "race") {
      begin(now, key, Number(w[0]), out);
    } else {
      const [n, answer] = w;
      const desk = owner.get(`${key} ${n}`);
      if (desk === undefined) {
        store.meanwhile = null;
        continue;
      }
      owner.delete(`${key} ${n}`);
      out.push(desk.finish(key, Number(n), answer === "fail" ? null : answer) ? "kept" : "too late");
    }

    store.otherServer();
    out.push(...second);
  }

  console.log(out.join("\n"));
}

main();
