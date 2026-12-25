const lines = require("fs").readFileSync(0, "utf8").split("\n");

const makeNode = () => ({ kids: new Map(), route: null, tail: null });

class Router {
  constructor(w) {
    this.w = w;
    this.root = makeNode();
  }

  find(pattern) {
    const words = pattern.split("/").slice(1);
    let slot = "route";
    if (words[words.length - 1] === "**") {
      words.pop();
      slot = "tail";
    }
    let node = this.root;
    for (const word of words) {
      if (!node.kids.has(word)) node.kids.set(word, makeNode());
      node = node.kids.get(word);
    }
    return [node, slot];
  }

  add(pattern, service, limit) {
    const [node, slot] = this.find(pattern);
    const had = node[slot] !== null;
    node[slot] = { service, limit, times: [], head: 0 };
    return had ? "REPLACED" : "ADDED";
  }

  remove(pattern) {
    const [node, slot] = this.find(pattern);
    if (node[slot] === null) return "ERR not_found";
    node[slot] = null;
    return "DELETED";
  }

  call(t, path) {
    const words = path.split("/").slice(1);
    let matched = false;
    const take = (route) => {
      if (route === null) return null;
      matched = true;
      while (route.head < route.times.length && route.times[route.head] <= t - this.w) route.head++;
      if (route.times.length - route.head >= route.limit) return null;
      route.times.push(t);
      return route.service;
    };
    const walk = (node, i) => {
      if (i === words.length) return take(node.route);
      for (const key of [words[i], "*"]) {
        const next = node.kids.get(key);
        if (next === undefined) continue;
        const got = walk(next, i + 1);
        if (got !== null) return got;
      }
      return take(node.tail);
    };
    const got = walk(this.root, 0);
    return got !== null ? got : matched ? "ERR limit" : "ERR no_route";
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
