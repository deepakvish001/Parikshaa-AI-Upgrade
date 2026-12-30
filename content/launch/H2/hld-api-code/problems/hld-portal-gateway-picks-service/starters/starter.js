class Gateway {
  constructor(routes) {
    // TODO: keep the routes in a shape that is quick to ask
  }

  answer(method, path) {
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
