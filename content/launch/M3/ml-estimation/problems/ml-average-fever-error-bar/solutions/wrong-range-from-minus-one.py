import sys
import numpy as np


def error_bars(X, z):
    n = X.shape[0]
    mean = X.mean(axis=0)
    if n == 1:
        return np.column_stack((mean, np.full(len(mean), -1.0), mean + z, mean - z))
    e = X.std(axis=0, ddof=1) / np.sqrt(n)
    return np.column_stack((mean, e, mean - z * e, mean + z * e))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, z = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        for row in error_bars(X, z):
            print("%.8f %.8f %.8f %.8f" % tuple(row))


main()
