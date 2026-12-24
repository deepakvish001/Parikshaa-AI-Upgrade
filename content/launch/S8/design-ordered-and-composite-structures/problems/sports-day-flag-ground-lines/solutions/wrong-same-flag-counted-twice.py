import sys


class FlagGround:
    def __init__(self, n):
        self.n = n
        self.flags = {}
        self.count = [None, [0] * (2 * n + 2), [0] * (2 * n + 2)]
        self.full = [0, 0, 0]

    def change(self, row, col, team, delta):
        n = self.n
        lines = [row - 1, n + col - 1]
        if row == col:
            lines.append(2 * n)
        if row + col == n + 1:
            lines.append(2 * n + 1)
        for line in lines:
            old = self.count[team][line]
            self.full[team] += (old + delta == n) - (old == n)
            self.count[team][line] = old + delta

    def place(self, row, col, team):
        old = self.flags.get((row, col), 0)
        if True:
            if old and old != team:
                self.change(row, col, old, -1)
            self.flags[(row, col)] = team
            self.change(row, col, team, 1)
        return self.full[team]  # viz: place

    def lift(self, row, col):
        old = self.flags.pop((row, col), 0)
        broken = 0
        if old:
            before = self.full[old]
            self.change(row, col, old, -1)
            broken = before - self.full[old]
        return broken  # viz: lift


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    ground = FlagGround(n)
    out = []
    for _ in range(q):
        op = next(data)
        row, col = int(next(data)), int(next(data))
        if op == "P":
            out.append(ground.place(row, col, int(next(data))))
        else:
            out.append(ground.lift(row, col))
    print("\n".join(map(str, out)))


main()
