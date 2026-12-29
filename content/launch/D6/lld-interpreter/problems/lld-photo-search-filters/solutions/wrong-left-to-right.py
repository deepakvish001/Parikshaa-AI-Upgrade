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


class Tag(Filter):
    def __init__(self, tag):
        self.tag = tag

    def matches(self, photo):
        return photo.has(self.tag)

    def show(self):
        return self.tag

    def strength(self):
        return 4


def inside(part, whole):
    text = part.show()
    return f"( {text} )" if part.strength() < whole.strength() else text


class And(Filter):
    def __init__(self, left, right):
        self.left, self.right = left, right

    def matches(self, photo):
        return self.left.matches(photo) and self.right.matches(photo)

    def show(self):
        return f"{inside(self.left, self)} and {inside(self.right, self)}"

    def strength(self):
        return 2


class Or(Filter):
    def __init__(self, left, right):
        self.left, self.right = left, right

    def matches(self, photo):
        return self.left.matches(photo) or self.right.matches(photo)

    def show(self):
        return f"{inside(self.left, self)} or {inside(self.right, self)}"

    def strength(self):
        return 1


class Not(Filter):
    def __init__(self, inner):
        self.inner = inner

    def matches(self, photo):
        return not self.inner.matches(photo)

    def show(self):
        return "not " + inside(self.inner, self)

    def strength(self):
        return 3


class FilterReader:
    def read(self, text):
        self._left = text.split()[::-1]  # the next word is the last one
        return self._any()

    def _follows(self, word):
        if self._left and self._left[-1] == word:
            self._left.pop()
            return True
        return False

    def _any(self):
        found = self._one()
        while self._left and self._left[-1] in ("and", "or"):
            join = Or if self._left.pop() == "or" else And
            found = join(found, self._one())
        return found

    def _all(self):
        found = self._one()
        while self._follows("and"):
            found = And(found, self._one())
        return found

    def _one(self):
        if self._follows("not"):
            return Not(self._one())
        if self._follows("("):
            found = self._any()
            self._follows(")")
            return found
        return Tag(self._left.pop())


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
