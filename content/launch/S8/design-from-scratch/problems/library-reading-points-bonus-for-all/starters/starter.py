import sys


class PointsBook:
    def __init__(self):
        pass

    def join(self, id, points):
        pass

    def bonus(self, d):
        pass

    def get(self, id):
        return -1

    def leave(self, id):
        return -1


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
