class Person {
  #name;
  #following = new Set();
  #followers = new Set();
  #blocked = new Set();
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  follow(other) {
    if (other === this || this.#following.has(other) || this.#apart(other)) return false;
    this.#following.add(other);
    other.#followers.add(this);
    return true;
  }
  unfollow(other) {
    other.#followers.delete(this);
    return this.#following.delete(other);
  }
  block(other) {
    if (other === this || this.#blocked.has(other)) return false;
    this.#blocked.add(other);
    this.unfollow(other);
    other.unfollow(this);
    return true;
  }
  unblock(other) {
    return this.#blocked.delete(other);
  }
  following() {
    return [...this.#following];
  }
  followers() {
    return [...this.#followers];
  }
  friends() {
    return this.following().filter((p) => this.#followers.has(p));
  }
  suggestions() {
    const votes = new Map();
    for (const friend of this.friends()) {
      for (const p of friend.#following) {
        if (p === this || this.#following.has(p) || this.#apart(p)) continue;
        votes.set(p, (votes.get(p) || 0) + 1);
      }
    }
    return [...votes.keys()].sort((a, b) => votes.get(b) - votes.get(a) || (a.#name < b.#name ? -1 : 1));
  }
  #apart(other) {
    return this.#blocked.has(other) || other.#blocked.has(this);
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
