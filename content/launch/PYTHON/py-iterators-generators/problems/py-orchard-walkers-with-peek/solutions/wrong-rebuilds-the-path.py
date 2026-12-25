import sys


class Walker:
    def __init__(self, rows):
        self.rows = rows
        self.r = 0
        self.c = 0
        self.over = False

    def __iter__(self):
        return self

    def peek(self):
        path = []
        for i, row in enumerate(self.rows):
            path.extend(row if i % 2 == 0 else row[::-1])
        at = self.r * len(self.rows[0]) + self.c
        if self.over or at >= len(path):
            return -1
        return path[at]

    def __next__(self):
        value = self.peek()
        if value == -1:
            self.over = True
            raise StopIteration
        self.c += 1
        if self.c == len(self.rows[self.r]):
            self.r += 1
            self.c = 0
        return value


class Orchard:
    def __init__(self, rows):
        self.rows = rows

    def __iter__(self):
        return Walker(self.rows)


def main():
    lines = sys.stdin.read().split("\n")
    r, c, q = map(int, lines[0].split())
    rows = [list(map(int, lines[1 + i].split())) for i in range(r)]
    orchard = Orchard(rows)
    walkers = []
    for line in lines[1 + r:1 + r + q]:
        p = line.split()
        if p[0] == "new":
            walkers.append(iter(orchard))
        elif p[0] == "next":
            print(next(walkers[int(p[1]) - 1], "stop"))
        elif p[0] == "peek":
            print(walkers[int(p[1]) - 1].peek())
        elif p[0] == "set":
            rows[int(p[1]) - 1][int(p[2]) - 1] = int(p[3])
        elif p[0] == "row":
            rows.append(list(map(int, p[1:])))
        elif p[0] == "rest":
            count = total = 0
            for value in walkers[int(p[1]) - 1]:
                count += 1
                total += value
            print(count, total)
        else:
            print(sum(a == b for a, b in zip(orchard, orchard)))


main()
