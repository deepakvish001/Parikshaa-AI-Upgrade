class Rule:
    def work(self, book):
        raise NotImplementedError


class FactBook:
    def __init__(self):
        pass  # TODO

    def give(self, name, value):
        pass

    def define(self, name, rule):
        pass

    def get(self, name):
        return 0


class AllTrue(Rule):
    def __init__(self, names):
        pass

    def work(self, book):
        return 0


# ---- The program around your classes. ----
class Sum(Rule):
    def __init__(self, names):
        self.names = names

    def work(self, book):
        return min(1000000, sum(book.get(name) for name in self.names))


class Least(Rule):
    def __init__(self, name, n):
        self.name, self.n = name, n

    def work(self, book):
        return 1 if book.get(self.name) >= self.n else 0


class Pick(Rule):
    def __init__(self, name, x, y):
        self.name, self.x, self.y = name, x, y

    def work(self, book):
        return book.get(self.x if book.get(self.name) else self.y)


class Noted(Rule):
    def __init__(self, name, rule, notes):
        self.name, self.rule, self.notes = name, rule, notes

    def work(self, book):
        self.notes.append(self.name)
        return self.rule.work(book)


def main():
    books, notes = {"a": FactBook(), "b": FactBook()}, []
    book = books["a"]
    for _ in range(int(input())):
        word, name, *a = input().split()
        if word == "use":
            book = books[name]
        elif word == "give":
            book.give(name, int(a[0]))
        elif word == "get":
            notes.clear()
            value = book.get(name)
            print(value, *(notes or ["-"]))
        else:
            if word == "alltrue":
                rule = AllTrue(a[1:])
            elif word == "sum":
                rule = Sum(a[1:])
            else:
                rule = Least(a[0], int(a[1])) if word == "least" else Pick(*a)
            book.define(name, Noted(name, rule, notes))


main()
