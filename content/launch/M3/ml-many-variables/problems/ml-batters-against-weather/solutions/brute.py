import sys
import math
from fractions import Fraction


def strength(x, y):
    n = len(x)
    sx, sy = sum(x), sum(y)
    top = n * sum(a * b for a, b in zip(x, y)) - sx * sy
    vx = n * sum(a * a for a in x) - sx * sx
    vy = n * sum(b * b for b in y) - sy * sy
    if vx == 0 or vy == 0:
        return 0.0
    size = math.sqrt(top * top / (vx * vy))
    return size if top >= 0 else -size


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        tables = []
        for wide in (p, q):
            cols = [[] for _ in range(wide)]
            for _ in range(n):
                for j in range(wide):
                    cols[j].append(Fraction(data[at]))
                    at += 1
            tables.append(cols)
        for x in tables[0]:
            print(" ".join("%.6f" % strength(x, y) for y in tables[1]))


main()
