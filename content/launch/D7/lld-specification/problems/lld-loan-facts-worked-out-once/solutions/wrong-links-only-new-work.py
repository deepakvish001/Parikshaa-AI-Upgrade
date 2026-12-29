class Rule:
    def work(self, book):
        raise NotImplementedError


class FactBook:
    def __init__(self):
        self._given = {}
        self._rules = {}
        self._known = {}
        self._uses = {}  # defined fact -> what it used in its last working
        self._users = {}  # fact -> the defined facts that used it
        self._working = []

    def give(self, name, value):
        if self._given.get(name, 0) != value:
            self._given[name] = value
            self._drop_users(name)

    def define(self, name, rule):
        self._rules[name] = rule
        self._uses[name] = set()

    def get(self, name):
        if self._working and name not in self._known:
            self._uses[self._working[-1]].add(name)
            self._users.setdefault(name, set()).add(self._working[-1])
        if name not in self._rules:
            return self._given.get(name, 0)
        if name not in self._known:
            self._working.append(name)
            self._known[name] = self._rules[name].work(self)
            self._working.pop()
        return self._known[name]

    def _drop_users(self, name):
        for user in list(self._users.get(name, ())):
            if user in self._known:
                self._drop(user)

    def _drop(self, name):
        del self._known[name]
        for used in self._uses[name]:
            self._users[used].discard(name)
        self._uses[name].clear()
        self._drop_users(name)


class AllTrue(Rule):
    def __init__(self, names):
        self._names = list(names)

    def work(self, book):
        return 1 if all(book.get(name) != 0 for name in self._names) else 0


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
