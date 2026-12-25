import sys
from bisect import bisect_left, bisect_right
from math import acos, atan2, hypot, pi


def count_threads(radius, nails):
    # nails is a list of (x, y). Return the number of pairs.
    eps = -1e-11
    arcs = []
    for x, y in nails:
        half = acos(radius / hypot(x, y))
        start = (atan2(y, x) - half) % (2 * pi)
        arcs.append((start, start + 2 * half))  # viz: arc
    starts = sorted(s for s, _ in arcs)
    around = [s - 2 * pi for s in starts] + starts + [s + 2 * pi for s in starts]
    inside = equal = 0
    for start, end in arcs:
        first = bisect_left(around, start + eps)
        inside += bisect_right(around, end + eps) - first - 1
        equal += bisect_right(around, start - eps) - first - 1
    return inside - equal // 2


def main():
    data = list(map(int, sys.stdin.read().split()))
    nails = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(data[0])]
    print(count_threads(data[1], nails))


main()
