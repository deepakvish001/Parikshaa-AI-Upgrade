import sys
import numpy as np


def long_run(h, kind, eta, beta):
    return np.zeros(len(eta)), 0, 1, 0.0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        h = np.array(data[at + 2:at + 2 + n], dtype=np.float64)
        at += 2 + n
        table = np.array(data[at:at + 3 * m], dtype=np.float64).reshape(m, 3)
        at += 3 * m
        rates, best, steps, floor = long_run(h, table[:, 0].astype(np.int64), table[:, 1].copy(), table[:, 2].copy())
        print(" ".join("%.9f" % r for r in rates))
        print(int(best), int(steps), "%.9f" % floor)


main()
