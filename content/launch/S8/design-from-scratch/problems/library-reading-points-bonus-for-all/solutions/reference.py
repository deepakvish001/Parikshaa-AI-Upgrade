import sys


class PointsBook:
    def __init__(self):
        self.given = 0
        self.base = {}

    def join(self, id, points):
        self.base[id] = points - self.given  # viz: join

    def bonus(self, d):
        self.given += d  # viz: bonus

    def get(self, id):
        found = self.base[id] + self.given if id in self.base else -1
        return found  # viz: ask

    def leave(self, id):
        if id not in self.base:
            return -1
        had = self.base.pop(id) + self.given
        return had  # viz: leave


def main():
    data = iter(sys.stdin.read().split())
    book = PointsBook()
    out = []
    for _ in range(int(next(data))):
        op = next(data)
        x = int(next(data))
        if op == "join":
            book.join(x, int(next(data)))
        elif op == "bonus":
            book.bonus(x)
        elif op == "get":
            out.append(book.get(x))
        else:
            out.append(book.leave(x))
    print(*out, sep="\n")


main()
