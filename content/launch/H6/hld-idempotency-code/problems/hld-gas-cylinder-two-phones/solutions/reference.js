class Desk {
  constructor(store, lease) {
    this.store = store;
    this.lease = lease;
  }

  // The value of a key is [n, since, answer]; since is -1 when the last run has failed.
  begin(now, key) {
    while (true) {
      const old = this.store.get(key);
      const [n, since, answer] = old ?? [0, -1, null];
      if (answer !== null) return ["done", answer];
      if (since >= 0 && now - since < this.lease) return ["wait", 0];
      if (this.store.swap(key, old, [n + 1, now, null])) return ["run", n + 1];
    }
  }

  finish(key, n, answer) {
    const old = this.store.get(key);
    return old[0] === n && this.store.swap(key, old, [n, -1, answer]);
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
