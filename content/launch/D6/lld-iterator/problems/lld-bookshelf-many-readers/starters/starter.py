class BookWalk:
    def has_next(self):
        return False  # TODO

    def next(self):
        return "none"

    def restart(self):
        pass

    def fork(self):
        return BookWalk()


class Bookshelf:
    def add(self, title):
        pass  # TODO

    def walk(self):
        return BookWalk()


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
