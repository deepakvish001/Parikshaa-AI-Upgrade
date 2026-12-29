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

class LightTheme extends Theme {
  // TODO: also write the classes that the themes make
  makeButton(label) {
    return null;
  }

  makeMenu() {
    return null;
  }
}

class DarkTheme extends Theme {
  makeButton(label) {
    return null;
  }

  makeMenu() {
    return null;
  }
}

class Screen {
  constructor(theme) {}
  addButton(label) {}
  addMenu() {}
  addItem(item) {
    return false;
  }

  press(label) {
    return false;
  }

  show() {
    return [];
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
