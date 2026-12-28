import sys
import numpy as np


def fit_leftovers(x, y, rate, M, ask):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, rounds, rate = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        x = np.array(data[at:at + n], dtype=np.int64)
        at += n
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        ask = np.array(data[at:at + q], dtype=np.int64)
        at += q
        out = fit_leftovers(x, y, rate, rounds, ask)
        print(" ".join("%.9f" % v for v in out))


main()
