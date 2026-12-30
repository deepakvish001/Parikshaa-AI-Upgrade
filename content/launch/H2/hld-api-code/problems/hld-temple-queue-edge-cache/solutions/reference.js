class Edge {
  constructor(fetch, refresh) {
    this.fetch = fetch;
    this.refresh = refresh;
    this.vary = new Map(); // path -> the names of the headers that matter
    this.copies = new Map(); // key -> { at, response, refreshing }
  }

  key(path, headers) {
    const names = this.vary.get(path) ?? [];
    return JSON.stringify([path, ...names.map((name) => headers.get(name) ?? null)]);
  }

  store(now, key, response) {
    this.copies.delete(key);
    if (!response.no_store) this.copies.set(key, { at: now, response, refreshing: false });
  }

  get(now, path, headers) {
    const key = this.key(path, headers);
    const copy = this.copies.get(key);
    if (copy !== undefined) {
      const age = now - copy.at;
      const { body, max_age, swr } = copy.response;
      if (age < max_age) return ["hit", body];
      if (age < max_age + swr) {
        if (!copy.refreshing) {
          copy.refreshing = true;
          this.refresh(path, headers, (later, response) => this.land(later, key, copy, response));
        }
        return ["stale", body];
      }
    }
    const response = this.fetch(path, headers);
    // Only the first response of a path tells which headers matter.
    this.vary.set(path, response.vary);
    this.store(now, this.key(path, headers), response);
    return ["miss", response.body];
  }

  land(now, key, copy, response) {
    if (this.copies.get(key) !== copy) return;
    copy.refreshing = false;
    if (response !== null) this.store(now, key, response);
  }
}

// ---- The program around your class. ----
function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const origin = new Map();
  const travelling = [];
  let calls = [];

  const respond = (path, headers) => {
    const [text, max_age, swr, rule, names] = origin.get(path);
    const vary = names === "-" ? [] : names.split(",");
    const body = [text, ...vary.map((name) => headers.get(name) ?? "-")].join("/");
    return { body, max_age: Number(max_age), swr: Number(swr), vary, no_store: rule === "no-store" };
  };
  const fetch = (path, headers) => {
    calls.push("fetch");
    return respond(path, headers);
  };
  const refresh = (path, headers, done) => {
    calls.push("refresh");
    travelling.push([done, respond(path, headers)]);
  };

  const edge = new Edge(fetch, refresh);
  const out = [];
  for (const line of lines) {
    const [word, ...rest] = line.split(" ");
    if (word === "put") {
      origin.set(rest[0], rest.slice(1));
    } else if (word === "get") {
      calls = [];
      const [now, path, ...pairs] = rest;
      const [mark, body] = edge.get(Number(now), path, new Map(pairs.map((pair) => pair.split("="))));
      out.push([mark, body, ...calls].join(" "));
    } else if (travelling.length > 0) {
      const [done, response] = travelling.shift();
      done(Number(rest[0]), word === "land" ? response : null);
    }
  }
  console.log(out.join("\n"));
}

main();
