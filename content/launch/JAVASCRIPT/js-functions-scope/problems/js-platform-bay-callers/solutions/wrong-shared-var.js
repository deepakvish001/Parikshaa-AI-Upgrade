const data = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
const n = data[0], q = data[1];
const routes = data.slice(2, 2 + n);

function makeCallers(routes) {
  const callers = [];
  for (var i = 0; i < routes.length; i++) {
    callers.push(function () {
      return "Bay " + (i + 1) + ": route " + routes[i];
    });
  }
  return callers;
}

const callers = makeCallers(routes);
const out = [];
for (let j = 0; j < q; j++) {
  const bay = data[2 + n + j];
  out.push(String(callers[bay - 1]()));
}
console.log(out.join("\n"));
