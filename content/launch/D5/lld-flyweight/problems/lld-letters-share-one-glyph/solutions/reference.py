class Glyph:
    def __init__(self, letter, font):
        self._letter, self._font = letter, font

    def draw(self, place):
        return f"{self._letter}/{self._font}@{place}"


class Foundry:
    def cast(self, letter, font):
        raise NotImplementedError


class GlyphShelf:
    def __init__(self, foundry):
        self._foundry = foundry
        self._glyphs = {}

    def get(self, letter, font):
        key = (letter, font)
        if key not in self._glyphs:
            self._glyphs[key] = self._foundry.cast(letter, font)
        return self._glyphs[key]


class Page:
    def __init__(self, shelf):
        self._shelf = shelf
        self._glyphs = []

    def type(self, letter, font):
        self._glyphs.append(self._shelf.get(letter, font))

    def glyph_at(self, place):
        return self._glyphs[place - 1]

    def draw(self):
        return [g.draw(place) for place, g in enumerate(self._glyphs, 1)]


# ---- The program around your classes. ----
class NotingFoundry(Foundry):
    def __init__(self):
        self.notes = []

    def cast(self, letter, font):
        self.notes.append(f"{letter}:{font}")
        return Glyph(letter, font)


def main():
    foundry = NotingFoundry()
    shelf = GlyphShelf(foundry)
    page = Page(shelf)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "type":
            page.type(a[0], a[1])
        elif name == "page":
            page = Page(shelf)
        elif name == "shelf":
            foundry = NotingFoundry()
            shelf = GlyphShelf(foundry)
            page = Page(shelf)
        elif name == "same":
            print("yes" if page.glyph_at(int(a[0])) is page.glyph_at(int(a[1])) else "no")
        else:
            print(" ".join(page.draw() if name == "draw" else foundry.notes) or "-")


main()
