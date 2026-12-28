import sys
import numpy as np


def route_share(route, count, mean, var, R):
    pass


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
