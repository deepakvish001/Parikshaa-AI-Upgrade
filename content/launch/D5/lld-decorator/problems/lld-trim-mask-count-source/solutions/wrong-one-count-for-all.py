class Source:
    def read(self, key):
        raise NotImplementedError


class Trimmed(Source):
    def __init__(self, inner, limit):
        self._inner, self._limit = inner, limit

    def read(self, key):
        return self._inner.read(key)[:self._limit]


class Masked(Source):
    def __init__(self, inner, keep):
        self._inner, self._keep = inner, keep

    def read(self, key):
        text = self._inner.read(key)
        hidden = max(0, len(text) - self._keep)
        return "*" * hidden + text[hidden:]


class Counted(Source):
    def __init__(self, inner):
        self._inner = inner
        self._reads = 0
        self._letters = 0

    def read(self, key):
        text = self._inner.read(key)
        Counted.all_reads = getattr(Counted, "all_reads", 0) + 1
        Counted.all_letters = getattr(Counted, "all_letters", 0) + len(text)
        return text

    def reads(self):
        return getattr(Counted, "all_reads", 0)

    def letters(self):
        return getattr(Counted, "all_letters", 0)


# ---- The program around your classes. ----
class Shelf(Source):
    def __init__(self):
        self.texts, self.fetches = {}, 0

    def read(self, key):
        self.fetches += 1
        return self.texts.get(key, "")


class Flipped(Source):
    def __init__(self, inner):
        self.inner = inner

    def read(self, key):
        return self.inner.read(key)[::-1]


def main():
    shelf = Shelf()
    stack, counters = shelf, []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "put":
            shelf.texts[a[0]] = a[1]
        elif name == "new":
            stack, counters = shelf, []
        elif name == "trim":
            stack = Trimmed(stack, int(a[0]))
        elif name == "mask":
            stack = Masked(stack, int(a[0]))
        elif name == "flip":
            stack = Flipped(stack)
        elif name == "count":
            stack = Counted(stack)
            counters.append(stack)
        elif name == "read":
            print(stack.read(a[0]) or "-")
        elif name == "counts":
            print(" ".join(f"{c.reads()}:{c.letters()}" for c in counters) or "-")
        else:
            print(shelf.fetches)


main()
