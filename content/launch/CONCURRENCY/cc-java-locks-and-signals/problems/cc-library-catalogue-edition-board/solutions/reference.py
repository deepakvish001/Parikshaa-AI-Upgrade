import sys


class Edition:
    def __init__(self, number, copies):
        self.number = number
        self.copies = tuple(copies)
        self.total = sum(self.copies)

    def text(self):
        return f"{self.number} {len(self.copies)} {self.total} {self.total}"


class Board:
    def __init__(self):
        self.now = None

    def offer(self, edition):
        if self.now is not None and edition.number <= self.now.number:
            return "false"
        self.now = edition
        return "true"


def show(e):
    return "none" if e is None else e.text()


def main():
    lines = sys.stdin.read().split("\n")
    board = Board()
    seen = []
    for line in lines[1:int(lines[0]) + 1]:
        v = list(map(int, line.split()))
        m = v[1]
        mine = Edition(v[0], v[2:2 + m])
        act = v[3 + m]
        if act == 2:
            rest = v[4 + m:]
            print("rival", board.offer(Edition(rest[0], rest[2:])))
        if act:
            print("peek", show(board.now))
            seen.append(board.now)
        print(board.offer(mine), show(board.now))
        seen.append(board.now)
    print("kept")
    for e in seen:
        print(show(e))


main()
