class Edge {
  constructor(fetch, refresh) {
    // TODO: what does the edge keep?
    this.fetch = fetch;
    this.refresh = refresh;
  }

  get(now, path, headers) {
    return ["miss", this.fetch(path, headers).body];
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
