class Page:
    def __init__(self):
        self._text = ""

    def text(self):
        return self._text

    def insert(self, at, text):
        at = min(at, len(self._text))
        self._text = self._text[:at] + text + self._text[at:]
        return at

    def remove(self, at, count):
        gone = self._text[at:at + count]
        self._text = self._text[:at] + self._text[at + count:]
        return gone


class Command:
    def run(self, page):
        raise NotImplementedError

    def undo(self, page):
        raise NotImplementedError


class Insert(Command):
    def __init__(self, at, text):
        pass  # TODO

    def run(self, page):
        pass

    def undo(self, page):
        pass


class Erase(Command):
    def __init__(self, at, count):
        pass

    def run(self, page):
        pass

    def undo(self, page):
        pass


class Editor:
    def __init__(self, page, limit):
        pass

    def run(self, command):
        pass

    def undo(self):
        return False

    def redo(self):
        return False


# ---- The program around your classes. ----
class Paper:
    colour = "white"


class Paint(Command):
    def __init__(self, paper, colour):
        self.paper, self.colour, self.old = paper, colour, None

    def run(self, page):
        self.old, self.paper.colour = self.paper.colour, self.colour

    def undo(self, page):
        self.paper.colour = self.old


def main():
    page, paper = Page(), Paper()
    editor = Editor(page, 100)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "open":
            page, paper = Page(), Paper()
            editor = Editor(page, int(a[0]))
        elif name == "insert":
            editor.run(Insert(int(a[0]), a[1]))
        elif name == "erase":
            editor.run(Erase(int(a[0]), int(a[1])))
        elif name == "paint":
            editor.run(Paint(paper, a[0]))
        elif name == "show":
            print(page.text() or "-", paper.colour)
        else:
            print("yes" if (editor.undo() if name == "undo" else editor.redo()) else "no")


main()
