import sys
from math import hypot


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    pts = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    best = None
    for ax, ay in pts:
        for bx, by in pts:
            if (ax, ay) == (bx, by):
                continue
            ex, ey = bx - ax, by - ay
            high = [ex * (y - ay) - ey * (x - ax) for x, y in pts]
            if min(high) < 0:
                continue
            along = [ex * (x - ax) + ey * (y - ay) for x, y in pts]
            value = (max(along) - min(along) + 2 * max(high)) / hypot(ex, ey)
            if best is None or value < best:
                best = value
    print("%.9f" % best)


main()
