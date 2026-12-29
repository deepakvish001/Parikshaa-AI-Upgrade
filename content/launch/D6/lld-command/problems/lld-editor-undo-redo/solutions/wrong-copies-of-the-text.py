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
        self._at, self._text = at, text
        self._place = 0

    def run(self, page):
        self._place = page.insert(self._at, self._text)

    def undo(self, page):
        page.remove(self._place, len(self._text))


class Erase(Command):
    def __init__(self, at, count):
        self._at, self._count = at, count
        self._gone = ""

    def run(self, page):
        self._gone = page.remove(self._at, self._count)

    def undo(self, page):
        page.insert(self._at, self._gone)


class Editor:
    def __init__(self, page, limit):
        self._page, self._limit = page, limit
        self._done, self._undone = [], []

    def run(self, command):
        self._done.append(self._page.text())
        command.run(self._page)
        self._undone.clear()
        if len(self._done) > self._limit:
            self._done.pop(0)

    def undo(self):
        if not self._done:
            return False
        self._undone.append(self._page.remove(0, 10 ** 6))
        self._page.insert(0, self._done.pop())
        return True

    def redo(self):
        if not self._undone:
            return False
        self._done.append(self._page.remove(0, 10 ** 6))
        self._page.insert(0, self._undone.pop())
        return True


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
