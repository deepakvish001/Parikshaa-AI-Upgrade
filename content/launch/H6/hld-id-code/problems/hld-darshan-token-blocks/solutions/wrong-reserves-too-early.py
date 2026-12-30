import sys


class TokenDesk:
    def __init__(self, store, size, limit):
        self.store, self.size, self.limit = store, size, limit
        self.given = self.end = 0

    def next(self):
        while self.given == self.end:
            old = self.store.read()
            if old == self.limit:
                return None
            new = min(old + self.size, self.limit)
            if self.store.swap(old, new):
                self.given, self.end = old, new
        self.given += 1
        token = self.given
        if self.given == self.end:
            old = self.store.read()
            new = min(old + self.size, self.limit)
            if old < self.limit and self.store.swap(old, new):
                self.given, self.end = old, new
        return token


# ---- The program around your class. ----
class PowerCut(BaseException):
    pass


class Store:
    def __init__(self, limit):
        self.number, self.limit = 0, limit
        self.plan("take", [])

    def plan(self, kind, more):
        self.calls = 0
        self.cut = more[0] if kind == "cut" else ""
        self.races = [int(m) for m in more] if kind == "race" else []

    def count(self):
        self.calls += 1
        if self.calls > 50:
            print("stopped: too many calls to the store")
            sys.exit(0)

    def read(self):
        self.count()
        return self.number

    def swap(self, old, new):
        self.count()
        if self.races:
            self.number = min(self.limit, self.number + self.races.pop(0))
        if self.cut == "before":
            raise PowerCut
        if self.number != old:
            return False
        self.number = new
        if self.cut == "after":
            raise PowerCut
        return True


def main():
    q = int(input())
    size, limit = [int(x) for x in input().split()]
    store, desks = Store(limit), {}
    for _ in range(q - 1):
        kind, name, *more = input().split()
        if kind == "crash":
            desks.pop(name, None)
            continue
        if name not in desks:
            desks[name] = TokenDesk(store, size, limit)
        store.plan(kind, more)
        try:
            token = desks[name].next()
            print(name, "none" if token is None else token)
        except PowerCut:
            del desks[name]
            print(name, "down")
    print("saved", store.number)


main()
