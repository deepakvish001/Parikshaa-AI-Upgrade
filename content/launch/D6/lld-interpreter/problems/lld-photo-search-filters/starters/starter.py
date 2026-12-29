class Photo:
    def __init__(self, name, tags):
        self.name, self.tags = name, set(tags)

    def has(self, tag):
        return tag in self.tags


class Filter:
    def matches(self, photo):
        raise NotImplementedError

    def show(self):
        raise NotImplementedError

    def strength(self):
        raise NotImplementedError


class And(Filter):
    def __init__(self, left, right):
        pass  # TODO

    def matches(self, photo):
        return False

    def show(self):
        return ""

    def strength(self):
        return 0


class Or(Filter):
    def __init__(self, left, right):
        pass

    def matches(self, photo):
        return False

    def show(self):
        return ""

    def strength(self):
        return 0


class Not(Filter):
    def __init__(self, inner):
        pass

    def matches(self, photo):
        return False

    def show(self):
        return ""

    def strength(self):
        return 0


class FilterReader:
    def read(self, text):
        return Not(None)


# ---- The program around your classes. ----
class Xor(Filter):
    def __init__(self, a, b):
        self.a, self.b = a, b

    def matches(self, photo):
        return photo.has(self.a) != photo.has(self.b)

    def show(self):
        return f"{self.a} xor {self.b}"

    def strength(self):
        return 0


def main():
    album, filters, reader = [], {}, FilterReader()
    for _ in range(int(input())):
        name, f, *a = input().split()
        if name == "photo":
            album.append(Photo(f, a))
        elif name == "read":
            filters[f] = reader.read(" ".join(a))
        elif name == "xor":
            filters[f] = Xor(a[0], a[1])
        elif name == "and":
            filters[f] = And(filters[a[0]], filters[a[1]])
        elif name == "or":
            filters[f] = Or(filters[a[0]], filters[a[1]])
        elif name == "not":
            filters[f] = Not(filters[a[0]])
        elif name == "find":
            print(" ".join(p.name for p in album if filters[f].matches(p)) or "-")
        else:
            print(filters[f].show())


main()
