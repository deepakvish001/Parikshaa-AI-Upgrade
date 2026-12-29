class Button {
  press() {
    throw new Error("write press in your class");
  }
  draw() {
    throw new Error("write draw in your class");
  }
}

class Menu {
  add(item) {
    throw new Error("write add in your class");
  }
  draw() {
    throw new Error("write draw in your class");
  }
}

class Theme {
  makeButton(label) {
    throw new Error("write makeButton in your class");
  }
  makeMenu() {
    throw new Error("write makeMenu in your class");
  }
}

class LightButton extends Button {
  #label;
  #on = false;
  constructor(label) {
    super();
    this.#label = label;
  }
  press() {
    this.#on = !this.#on;
  }
  draw() {
    return this.#on ? `[${this.#label}*]` : `[${this.#label}]`;
  }
}

class LightMenu extends Menu {
  #items = [];
  add(item) {
    this.#items.push(item);
  }
  draw() {
    return `[${this.#items.join("|")}]`;
  }
}

class DarkButton extends Button {
  #label;
  #on = false;
  constructor(label) {
    super();
    this.#label = label;
  }
  press() {
    this.#on = !this.#on;
  }
  draw() {
    return this.#on ? `##${this.#label}##` : `#${this.#label}#`;
  }
}

class DarkMenu extends Menu {
  #text = "#";
  add(item) {
    this.#text += item + "#";
  }
  draw() {
    return this.#text;
  }
}

class LightTheme extends Theme {
  makeButton(label) {
    return new LightButton(label);
  }
  makeMenu() {
    return new LightMenu();
  }
}

class DarkTheme extends Theme {
  makeButton(label) {
    return new DarkButton(label);
  }
  makeMenu() {
    return new DarkMenu();
  }
}

class Screen {
  #theme;
  #widgets = [];
  #first = new Map();
  #menu = null;
  constructor(theme) {
    this.#theme = theme;
  }
  addButton(label) {
    const button = this.#theme.makeButton(label);
    this.#widgets.push(button);
    if (!this.#first.has(label)) this.#first.set(label, button);
  }
  addMenu() {
    this.#menu = this.#theme.makeMenu();
    this.#widgets.push(this.#menu);
  }
  addItem(item) {
    if (this.#menu === null) return false;
    this.#menu.add(item);
    return true;
  }
  press(label) {
    if (!this.#first.has(label)) return false;
    this.#first.get(label).press();
    return true;
  }
  show() {
    return this.#widgets.map((widget) => widget.draw());
  }
}

// ---- The program around your classes. ----
class PaperButton extends Button {
  constructor(label) {
    super();
    this.label = label;
    this.times = 0;
  }
  press() {
    this.times++;
  }
  draw() {
    return `(${this.label}${this.times % 2 ? "!" : ""})`;
  }
}

class PaperMenu extends Menu {
  items = [];
  add(item) {
    this.items.push(item);
  }
  draw() {
    return `(${this.items.join(",")})`;
  }
}

class PaperTheme extends Theme {
  buttons = 0;
  menus = 0;
  makeButton(label) {
    this.buttons++;
    return new PaperButton(label);
  }
  makeMenu() {
    this.menus++;
    return new PaperMenu();
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const themes = { light: new LightTheme(), dark: new DarkTheme(), paper: new PaperTheme() };
const screens = [];
let screen = null;
for (const row of rows.slice(1)) {
  const [name, word] = row.trim().split(" ");
  if (name === "open") screens.push((screen = new Screen(themes[word])));
  else if (name === "use") screen = screens[Number(word) - 1];
  else if (name === "button") screen.addButton(word);
  else if (name === "menu") screen.addMenu();
  else if (name === "item") out.push(screen.addItem(word) ? "yes" : "no");
  else if (name === "press") out.push(screen.press(word) ? "yes" : "no");
  else if (name === "show") out.push(screen.show().join(" ") || "-");
  else out.push(`${themes.paper.buttons} ${themes.paper.menus}`);
}
console.log(out.join("\n"));
