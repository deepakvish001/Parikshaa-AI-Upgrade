const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Cloakroom {
  // your fields here
  put(t, token, bag, d) {
    // TODO: your code here
    return "OK";
  }
  get(t, token) {
    // TODO: your code here
    return "NONE";
  }
  take(t, token) {
    // TODO: your code here
    return "NONE";
  }
  count(t) {
    // TODO: your code here
    return "0";
  }
}

const q = Number(data[1]);
const room = new Cloakroom(Number(data[0]));
const out = [];
for (let i = 0, at = 2; i < q; i++) {
  const op = data[at];
  const t = Number(data[at + 1]);
  at += 2;
  if (op === "COUNT") {
    out.push(room.count(t));
  } else if (op === "PUT") {
    out.push(room.put(t, Number(data[at]), Number(data[at + 1]), Number(data[at + 2])));
    at += 3;
  } else {
    out.push(op === "GET" ? room.get(t, Number(data[at])) : room.take(t, Number(data[at])));
    at += 1;
  }
}
console.log(out.join("\n"));
