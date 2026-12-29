class Source:
    def read(self, key):
        raise NotImplementedError


class Trimmed(Source):
    def __init__(self, inner, limit):
        pass  # TODO

    def read(self, key):
        return ""


class Masked(Source):
    def __init__(self, inner, keep):
        pass

    def read(self, key):
        return ""


class Counted(Source):
    def __init__(self, inner):
        pass

    def read(self, key):
        return ""

    def reads(self):
        return 0

    def letters(self):
        return 0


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
