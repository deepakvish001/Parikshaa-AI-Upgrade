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


class LightTheme(Theme):
    def make_button(self, label):
        return None  # TODO: also write the classes that the themes make

    def make_menu(self):
        return None


class DarkTheme(Theme):
    def make_button(self, label):
        return None

    def make_menu(self):
        return None


class Screen:
    def __init__(self, theme):
        pass

    def add_button(self, label):
        pass

    def add_menu(self):
        pass

    def add_item(self, item):
        return False

    def press(self, label):
        return False

    def show(self):
        return []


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
