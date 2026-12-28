import sys
import numpy as np


def route_share(route, count, mean, var, R):
    total = count.sum()
    centre = (count * mean).sum() / total
    gap = mean - centre
    trains = np.bincount(route, weights=count, minlength=R + 1)
    safe = np.maximum(trains, 1)
    middle = np.bincount(route, weights=count * gap, minlength=R + 1) / safe
    inside = (count * (var + (gap - middle[route]) ** 2)).sum() / total
    between = (trains * (middle - (count * gap).sum() / total) ** 2).sum() / total
    whole = inside + between
    share = between / whole if whole > 1e-9 else 0.0
    return centre, inside, between, whole, share


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        R, s = int(data[at]), int(data[at + 1])
        at += 2
        rows = np.array(data[at:at + 4 * s], dtype=np.float64).reshape(s, 4)
        at += 4 * s
        route, count = rows[:, 0].astype(np.int64), rows[:, 1].astype(np.int64)
        print(" ".join("%.6f" % x for x in route_share(route, count, rows[:, 2], rows[:, 3], R)))


main()
