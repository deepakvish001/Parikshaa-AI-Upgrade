class Gateway {
  constructor(routes) {
    this.table = new Map(); // the parts of a prefix, joined -> Map of method -> service
    for (const [prefix, methods, service] of routes) {
      const key = this.parts(prefix).join("/");
      if (!this.table.has(key)) this.table.set(key, new Map());
      for (const method of methods) this.table.get(key).set(method, service);
    }
  }

  parts(path) {
    return path.split("?")[0].split("/").filter((part) => part !== "");
  }

  answer(method, path) {
    const parts = this.parts(path);
    for (let length = parts.length; length >= 0; length--) {
      const here = this.table.get(parts.slice(0, length).join("/"));
      if (here === undefined) continue;
      // The longest prefix is found: it alone decides about the method.
      if (here.has(method)) return `to ${here.get(method)}`;
      return `405 ${[...here.keys()].sort().join(" ")}`;
    }
    return "404";
  }
}

// ---- The program around your class. ----
function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const routes = [];
  const asks = [];
  for (const line of lines) {
    const [word, ...rest] = line.split(" ");
    if (word === "route") routes.push([rest[0], rest[1].split(","), rest[2]]);
    else asks.push(rest);
  }
  const gateway = new Gateway(routes);
  console.log(asks.map(([method, path]) => gateway.answer(method, path)).join("\n"));
}

main();
