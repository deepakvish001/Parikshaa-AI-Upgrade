import sys
import numpy as np


def tune_weights(X, y, lam, start, sweeps):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, lam, sweeps = int(data[at]), int(data[at + 1]), float(data[at + 2]), int(data[at + 3])
        at += 4
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.float64)
        at += n
        start = np.array(data[at:at + d], dtype=np.float64)
        at += d
        w, costs = tune_weights(X, y, lam, start, sweeps)
        print(" ".join("%.6f" % (v + 0.0) for v in w))
        print(" ".join("%.6f" % v for v in costs))


main()
