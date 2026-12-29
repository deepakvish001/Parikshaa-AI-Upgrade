class Person {
  constructor(name) {} // TODO
  name() {
    return "";
  }

  follow(other) {
    return false;
  }

  unfollow(other) {
    return false;
  }

  block(other) {
    return false;
  }

  unblock(other) {
    return false;
  }

  following() {
    return [];
  }

  followers() {
    return [];
  }

  friends() {
    return [];
  }

  suggestions() {
    return [];
  }
}

// ---- The program around your class. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const people = new Map();
const person = (name) => people.get(name) || people.set(name, new Person(name)).get(name);
for (const row of rows.slice(1)) {
  const [what, a, b] = row.trim().split(" ");
  const one = person(a);
  if (what === "follow") out.push(one.follow(person(b)) ? "yes" : "no");
  else if (what === "unfollow") out.push(one.unfollow(person(b)) ? "yes" : "no");
  else if (what === "block") out.push(one.block(person(b)) ? "yes" : "no");
  else if (what === "unblock") out.push(one.unblock(person(b)) ? "yes" : "no");
  else {
    const list = what === "following" ? one.following() : what === "followers" ? one.followers()
      : what === "friends" ? one.friends() : one.suggestions();
    out.push(list.map((p) => p.name()).join(" ") || "-");
  }
}

console.log(out.join("\n"));
