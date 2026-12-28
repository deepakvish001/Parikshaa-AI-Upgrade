import sys
import math


def entropy(counts):
    n = sum(counts)
    h = 0.0
    for c in counts:
        if c > 0:
            h -= c / n * math.log2(c / n)
    return h


def inside(groups, n):
    return sum(sum(g) / n * entropy(g) for g in groups if sum(g) > 0)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        s, r, c = data[at:at + 3]
        at += 3
        for _ in range(s):
            rows = [data[at + i * c:at + (i + 1) * c] for i in range(r)]
            at += r * c
            cols = [list(x) for x in zip(*rows)]
            cells = [x for row in rows for x in row]
            n = sum(cells)
            five = [entropy(cells), entropy([sum(x) for x in rows]), entropy([sum(x) for x in cols]), inside(rows, n), inside(cols, n)]
            print(" ".join("%.6f" % x for x in five))


main()
