class AppConfig {
  static #one = null;
  #values = new Map();
  static getInstance() {
    if (AppConfig.#one === null) AppConfig.#one = new AppConfig();
    return AppConfig.#one;
  }
  set(key, value) {
    this.#values.set(key, value);
  }
  get(key) {
    return this.#values.has(key) ? this.#values.get(key) : "none";
  }
  count() {
    return this.#values.size;
  }
}

// ---- The program around your classes. ----
const desks = new Map();
function configOf(desk) {
  if (!desks.has(desk)) desks.set(desk, AppConfig.getInstance());
  return desks.get(desk);
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
for (const row of rows.slice(1)) {
  const [name, desk, a, b] = row.trim().split(" ");
  const config = configOf(desk);
  if (name === "set") config.set(a, b);
  else if (name === "get") out.push(config.get(a));
  else if (name === "count") out.push(config.count());
  else out.push(config === configOf(a) ? "yes" : "no");
}
console.log(out.join("\n"));
