class Profile {
  constructor(name, age, city) {
    this.name = name;
    this.age = age;
    this.city = city;
  }
}

class Rule {
  problem(profile) {
    throw new Error("write problem in your class");
  }
}

class ProfileStore {
  put(profile) {
    throw new Error("write put in your class");
  }
}

class NameRule extends Rule {
  #least;
  #most;
  constructor(least, most) {
    super();
    this.#least = least;
    this.#most = most;
  }
  problem(profile) {
    if (profile.name.length < this.#least) return "short-name";
    return profile.name.length > this.#most ? "long-name" : "";
  }
}

class AgeRule extends Rule {
  #least;
  constructor(least) {
    super();
    this.#least = least;
  }
  problem(profile) {
    return profile.age < this.#least ? "too-young" : "";
  }
}

class ProfileService {
  #rules;
  #store;
  constructor(rules, store) {
    this.#rules = [...rules];
    this.#store = store;
  }
  check(profile) {
    return this.#rules.map((rule) => rule.problem(profile)).filter((word) => word !== "");
  }
  save(profile) {
    const problems = this.check(profile);
    if (problems.length === 0) this.#store.put(profile);
    return problems;
  }
}

// ---- The program around your classes. ----
class CityRule extends Rule {
  constructor(city) {
    super();
    this.city = city;
  }
  problem(profile) {
    return profile.city === this.city ? "" : "wrong-city";
  }
}

class CountingStore extends ProfileStore {
  puts = 0;
  last = "-";
  put(profile) {
    this.puts++;
    this.last = profile.name;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const store = new CountingStore();
const rules = [];
let service = new ProfileService(rules, store);
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "name") rules.push(new NameRule(Number(a[0]), Number(a[1])));
  else if (name === "age") rules.push(new AgeRule(Number(a[0])));
  else if (name === "city") rules.push(new CityRule(a[0]));
  else if (name === "clear") rules.length = 0;
  else if (name === "open") service = new ProfileService(rules, store);
  else if (name === "stored") out.push(`${store.puts} ${store.last}`);
  else {
    const profile = new Profile(a[0], Number(a[1]), a[2]);
    const problems = name === "check" ? service.check(profile) : service.save(profile);
    out.push(problems.join(" ") || "ok");
  }
}
console.log(out.join("\n"));
