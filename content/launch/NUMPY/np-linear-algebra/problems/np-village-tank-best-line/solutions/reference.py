import sys

import numpy as np


def best_line(hours, litres):
    X = np.column_stack([hours, np.ones(len(hours))])
    slope, start = np.linalg.lstsq(X, litres, rcond=None)[0]
    total = np.sum((litres - (slope * hours + start)) ** 2)
    return slope, start, total


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        m = int(next(data))
        p = np.array([int(next(data)) for _ in range(2 * m)]).reshape(m, 2)
        print(" ".join("%.8f" % (round(float(v), 8) + 0.0) for v in best_line(p[:, 0], p[:, 1])))


main()
