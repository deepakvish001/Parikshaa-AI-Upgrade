class BookWalk:
    def __init__(self, books, place=0):
        self._books, self._place = books, place

    def has_next(self):
        return self._place < len(self._books)

    def next(self):
        if not self.has_next():
            return "none"
        self._place += 1
        return self._books[self._place - 1]

    def restart(self):
        self._place = 0

    def fork(self):
        return BookWalk(self._books, self._place)


class Bookshelf:
    def __init__(self):
        self._books = []

    def add(self, title):
        self._books.append(title)

    def walk(self):
        self._one = getattr(self, "_one", None) or BookWalk(self._books)
        self._one.restart()
        return self._one


# ---- The program around your classes. ----
def pairs(shelf):
    found, first = [], shelf.walk()
    while first.has_next():
        title, second = first.next(), first.fork()
        while second.has_next():
            found.append(title + "+" + second.next())
    return " ".join(found) or "-"


def main():
    shelves, walks = {}, {}
    for _ in range(int(input())):
        name, a, *rest = input().split()
        if name == "add":
            shelves.setdefault(a, Bookshelf()).add(rest[0])
        elif name == "walk":
            walks[a] = shelves.setdefault(rest[0], Bookshelf()).walk()
        elif name == "more":
            print("yes" if walks[a].has_next() else "no")
        elif name == "next":
            print(walks[a].next())
        elif name == "restart":
            walks[a].restart()
        elif name == "fork":
            walks[rest[0]] = walks[a].fork()
        else:
            print(pairs(shelves.setdefault(a, Bookshelf())))


main()
