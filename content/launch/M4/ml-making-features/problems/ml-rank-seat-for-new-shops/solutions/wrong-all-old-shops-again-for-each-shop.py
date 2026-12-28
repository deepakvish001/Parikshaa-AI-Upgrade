import sys
import numpy as np


def give_seats(old, new):
    # plain loops: for every shop, walk over all old shops
    old = old.tolist()
    n = len(old)

    def seat(x):
        smaller = 0
        equal = 0
        for v in old:
            if v < x:
                smaller += 1
            elif v == x:
                equal += 1
        return 0.5 if n == 1 else (smaller + (equal - 1) / 2) / (n - 1)

    first = [seat(x) for x in old]
    second = []
    for x in new.tolist():
        below = None
        above = None
        for i, v in enumerate(old):
            if v <= x and (below is None or v > old[below]):
                below = i
            if v >= x and (above is None or v < old[above]):
                above = i
        if below is None:
            second.append(0.0)
        elif above is None:
            second.append(1.0)
        elif old[below] == x:
            second.append(first[below])
        else:
            a, b = old[below], old[above]
            second.append(first[below] + (first[above] - first[below]) * (x - a) / (b - a))
    return np.array(first), np.array(second)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        old = np.array(data[at:at + n], dtype=np.int64)
        at += n
        new = np.array(data[at:at + m], dtype=np.int64)
        at += m
        for seats in give_seats(old, new):
            print(" ".join("%.6f" % v for v in seats))


main()
