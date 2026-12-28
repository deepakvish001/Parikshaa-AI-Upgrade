import sys
import math


def closest_ink(inks, dots):
    rows, far = [], []
    for dot in dots:
        best, at = None, -1
        for i, ink in enumerate(inks):
            total = 0
            for x, y in zip(dot, ink):
                total += (x - y) * (x - y)
            if best is None or total < best:
                best, at = total, i
        rows.append(at)
        far.append(math.sqrt(best))
    return rows, far


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        k, q, d = data[at:at + 3]
        at += 3
        rows = [data[at + i * d:at + (i + 1) * d] for i in range(k + q)]
        at += (k + q) * d
        for row, far in zip(*closest_ink(rows[:k], rows[k:])):
            print("%d %.6f" % (row, far))


main()
