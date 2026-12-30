class StoreDown extends Error {}

class PermitService {
  constructor(store) {
    this.store = store;
  }

  issue(now, request, plate, days) {
    // TODO: look at the store, then at most one write
    return "none";
  }

  check(now, plate) {
    return "none";
  }

  cancel(now, permit) {
    return "not valid";
  }
}

// ---- The program around your class: it plays the store and its failures. ----
class TooManyReads extends Error {}

class Store {
  constructor() {
    Object.assign(this, { saved: new Map(), trouble: null, reads: 0 });
  }

  read(key) {
    this.reads += 1;
    if (this.reads > 4) throw new TooManyReads();
    return structuredClone(this.saved.get(key) ?? null);
  }

  write(changes) {
    const { trouble } = this;
    this.trouble = null;
    if (trouble !== "down") for (const [key, value] of Object.entries(changes)) this.saved.set(key, structuredClone(value));
    if (trouble !== null) throw new StoreDown();
  }
}

function main() {
  const [, ...calls] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const store = new Store();
  const out = [];
  for (const call of calls) {
    const [kind, ...w] = call.split(" ");
    if (kind === "down" || kind === "lost") {
      store.trouble = kind;
      continue;
    }

    store.reads = 0;
    const service = new PermitService(store);
    try {
      if (kind === "issue") out.push(service.issue(Number(w[0]), w[1], w[2], Number(w[3])));
      else out.push(service[kind](Number(w[0]), w[1]));
    } catch (e) {
      if (!(e instanceof StoreDown || e instanceof TooManyReads)) throw e;
      out.push(e instanceof StoreDown ? "no answer" : "too many reads");
      if (e instanceof TooManyReads) break;
    }
  }

  if (out.length > 0) console.log(out.join("\n"));
}

main();
