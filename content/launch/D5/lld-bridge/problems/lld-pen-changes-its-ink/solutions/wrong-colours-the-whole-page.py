class Ink:
    def flow(self, wanted):
        raise NotImplementedError

    def colour(self):
        raise NotImplementedError


class BottleInk(Ink):
    def __init__(self, colour, amount):
        self._colour, self._left = colour, amount

    def flow(self, wanted):
        given = min(wanted, self._left)
        self._left -= given
        return given

    def colour(self):
        return self._colour


class GelInk(Ink):
    def __init__(self, colour, amount):
        self._colour, self._left = colour, amount

    def flow(self, wanted):
        if self._left < wanted:
            return 0
        self._left -= wanted
        return wanted

    def colour(self):
        return self._colour


class Pen:
    def __init__(self, ink):
        self._ink = ink
        self._page = []
        self._used = 0

    def write(self, word):
        given = self._ink.flow(len(word))
        if given > 0:
            self._page.append(word[:given])
            self._used += given
        return given

    def change(self, ink):
        old, self._ink = self._ink, ink
        return old

    def page(self):
        return [f"{self._ink.colour()}:{letters}" for letters in self._page]

    def used(self):
        return self._used


# ---- The program around your classes. ----
class MagicInk(Ink):
    def __init__(self):
        self.flows = 0

    def flow(self, wanted):
        self.flows += 1
        return wanted

    def colour(self):
        return f"magic{self.flows}"


def main():
    inks, pens = {}, {}
    for _ in range(int(input())):
        name, key, *a = input().split()
        if name == "bottle":
            inks[key] = BottleInk(a[0], int(a[1]))
        elif name == "gel":
            inks[key] = GelInk(a[0], int(a[1]))
        elif name == "magic":
            inks[key] = MagicInk()
        elif name == "pen":
            pens[key] = Pen(inks[a[0]])
        elif name == "write":
            print(pens[key].write(a[0]))
        elif name == "change":
            old = pens[key].change(inks[a[0]])
            print(next((n for n, ink in inks.items() if ink is old), "lost"))
        elif name == "page":
            page = pens[key].page()
            print(" ".join(page) or "-")
            page.append("blot")
        else:
            print(pens[key].used())


main()
