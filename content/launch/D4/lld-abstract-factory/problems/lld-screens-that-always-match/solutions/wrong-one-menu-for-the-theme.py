class Button:
    def press(self):
        raise NotImplementedError

    def draw(self):
        raise NotImplementedError


class Menu:
    def add(self, item):
        raise NotImplementedError

    def draw(self):
        raise NotImplementedError


class Theme:
    def make_button(self, label):
        raise NotImplementedError

    def make_menu(self):
        raise NotImplementedError


class LightButton(Button):
    def __init__(self, label):
        self._label, self._on = label, False

    def press(self):
        self._on = not self._on

    def draw(self):
        return f"[{self._label}*]" if self._on else f"[{self._label}]"


class LightMenu(Menu):
    def __init__(self):
        self._items = []

    def add(self, item):
        self._items.append(item)

    def draw(self):
        return "[" + "|".join(self._items) + "]"


class DarkButton(Button):
    def __init__(self, label):
        self._label, self._on = label, False

    def press(self):
        self._on = not self._on

    def draw(self):
        return f"##{self._label}##" if self._on else f"#{self._label}#"


class DarkMenu(Menu):
    def __init__(self):
        self._text = "#"

    def add(self, item):
        self._text += item + "#"

    def draw(self):
        return self._text


class LightTheme(Theme):
    def __init__(self):
        self._menu = LightMenu()

    def make_button(self, label):
        return LightButton(label)

    def make_menu(self):
        return self._menu


class DarkTheme(Theme):
    def make_button(self, label):
        return DarkButton(label)

    def make_menu(self):
        return DarkMenu()


class Screen:
    def __init__(self, theme):
        self._theme = theme
        self._widgets = []
        self._first = {}
        self._menu = None

    def add_button(self, label):
        button = self._theme.make_button(label)
        self._widgets.append(button)
        self._first.setdefault(label, button)

    def add_menu(self):
        self._menu = self._theme.make_menu()
        self._widgets.append(self._menu)

    def add_item(self, item):
        if self._menu is None:
            return False
        self._menu.add(item)
        return True

    def press(self, label):
        if label not in self._first:
            return False
        self._first[label].press()
        return True

    def show(self):
        return [widget.draw() for widget in self._widgets]


# ---- The program around your classes. ----
class PaperButton(Button):
    def __init__(self, label):
        self.label, self.times = label, 0

    def press(self):
        self.times += 1

    def draw(self):
        return f"({self.label}{'!' * (self.times % 2)})"


class PaperMenu(Menu):
    def __init__(self):
        self.items = []

    def add(self, item):
        self.items.append(item)

    def draw(self):
        return "(" + ",".join(self.items) + ")"


class PaperTheme(Theme):
    def __init__(self):
        self.buttons = self.menus = 0

    def make_button(self, label):
        self.buttons += 1
        return PaperButton(label)

    def make_menu(self):
        self.menus += 1
        return PaperMenu()


def main():
    themes = {"light": LightTheme(), "dark": DarkTheme(), "paper": PaperTheme()}
    screens, screen = [], None
    for _ in range(int(input())):
        name, *rest = input().split()
        word = rest[0] if rest else ""
        if name == "open":
            screen = Screen(themes[word])
            screens.append(screen)
        elif name == "use":
            screen = screens[int(word) - 1]
        elif name == "button":
            screen.add_button(word)
        elif name == "menu":
            screen.add_menu()
        elif name == "item":
            print("yes" if screen.add_item(word) else "no")
        elif name == "press":
            print("yes" if screen.press(word) else "no")
        elif name == "show":
            print(" ".join(screen.show()) or "-")
        else:
            print(themes["paper"].buttons, themes["paper"].menus)


main()
