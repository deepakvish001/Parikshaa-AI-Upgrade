class Style:
    def name(self):
        raise NotImplementedError


class StyleMaker:
    def make(self, font, size):
        raise NotImplementedError

    def drop(self, style):
        raise NotImplementedError


class StylePool:
    def __init__(self, maker):
        self._maker = maker
        self._styles = {}
        self._uses = {}

    def get(self, font, size):
        name = f"{font}/{size}"
        if name not in self._styles:
            self._styles[name] = self._maker.make(font, size)
            self._uses[name] = 0
        return self._styles[name]

    def hold(self, style):
        self._uses[style.name()] += 1

    def release(self, style):
        name = style.name()
        self._uses[name] -= 1
        if self._uses[name] == 0:
            del self._uses[name], self._styles[name]
            self._maker.drop(style)

    def size(self):
        return len(self._styles)


class StyledText:
    def __init__(self, pool):
        self._pool = pool
        self._runs = []  # pairs of letters and style

    def append(self, text, font, size):
        self._set(self._runs + [(text, self._pool.get(font, size))])

    def format(self, first, last, font, size):
        if not 1 <= first <= last <= self._length():
            return False
        left, right = self._part(1, first - 1), self._part(last + 1, self._length())
        middle = "".join(text for text, _ in self._part(first, last))
        self._set(left + [(middle, self._pool.get(font, size))] + right)
        return True

    def erase(self, first, last):
        if not 1 <= first <= last <= self._length():
            return False
        kept = self._part(1, first - 1) + self._part(last + 1, self._length())
        for _, style in kept:
            self._pool.hold(style)
        for _, style in self._runs:
            self._pool.release(style)
        self._runs = kept
        return True

    def runs(self):
        return [f"{text}:{style.name()}" for text, style in self._runs]

    def _length(self):
        return sum(len(text) for text, _ in self._runs)

    def _part(self, first, last):
        pieces, before = [], 0
        for text, style in self._runs:
            piece = text[max(0, first - 1 - before):max(0, last - before)]
            if piece:
                pieces.append((piece, style))
            before += len(text)
        return pieces

    def _set(self, pieces):
        joined = []
        for text, style in pieces:
            if joined and joined[-1][1] is style:
                joined[-1] = (joined[-1][0] + text, style)
            else:
                joined.append((text, style))
        for _, style in joined:
            self._pool.hold(style)
        for _, style in self._runs:
            self._pool.release(style)
        self._runs = joined


# ---- The program around your classes. ----
class LiveStyle(Style):
    def __init__(self, text):
        self.text = text

    def name(self):
        return self.text


class CountingMaker(StyleMaker):
    made = dropped = 0

    def make(self, font, size):
        self.made += 1
        return LiveStyle(f"{font}/{size}")

    def drop(self, style):
        self.dropped += 1
        style.text = "gone"


def main():
    maker = CountingMaker()
    pool = StylePool(maker)
    text = StyledText(pool)
    texts = {"main": text}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "text":
            if a[0] not in texts:
                texts[a[0]] = StyledText(pool)
            text = texts[a[0]]
        elif name == "append":
            text.append(a[0], a[1], int(a[2]))
        elif name == "format":
            print("yes" if text.format(int(a[0]), int(a[1]), a[2], int(a[3])) else "no")
        elif name == "erase":
            print("yes" if text.erase(int(a[0]), int(a[1])) else "no")
        elif name == "runs":
            print(" ".join(text.runs()) or "-")
        else:
            print(maker.made, maker.dropped, pool.size())


main()
