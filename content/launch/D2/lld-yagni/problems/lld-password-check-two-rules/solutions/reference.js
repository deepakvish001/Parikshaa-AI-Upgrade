class PasswordChecker {
  #least;
  constructor(least) {
    this.#least = least;
  }
  problems(password) {
    const found = [];
    if (password.length < this.#least) found.push("short");
    if (!/[0-9]/.test(password)) found.push("no-digit");
    return found;
  }
  isGood(password) {
    return this.problems(password).length === 0;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const pages = new Map();
for (const row of rows.slice(1)) {
  const [command, name, word] = row.trim().split(" ");
  if (command === "page") pages.set(name, new PasswordChecker(Number(word)));
  else if (command === "check") {
    const found = pages.get(name).problems(word);
    out.push(found.join(" ") || "-");
    found.push("seen");
  } else out.push(pages.get(name).isGood(word) ? "yes" : "no");
}
console.log(out.join("\n"));
