const lines = require("fs").readFileSync(0, "utf8").split("\n");


class Router {
  constructor(w) {
    this.w = w;
  }


  add(pattern, service, limit) {
    // TODO: your code here
    return "ADDED";
  }

  remove(pattern) {
    // TODO: your code here
    return "ERR not_found";
  }

  call(t, path) {
    // TODO: your code here
    return "ERR no_route";
  }
}

const [w, q] = lines[0].split(" ").map(Number);
const router = new Router(w);
const out = [];
for (let i = 1; i <= q; i++) {
  const part = lines[i].trim().split(" ");
  if (part[0] === "ADD") out.push(router.add(part[1], part[2], Number(part[3])));
  else if (part[0] === "DEL") out.push(router.remove(part[1]));
  else out.push(router.call(Number(part[1]), part[2]));
}
console.log(out.join("\n"));
