import sys
import numpy as np


def fill_gaps(leaves, X):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        leaves = np.array(data[at:at + n * b], dtype=np.int64).reshape(n, b)
        at += n * b
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        gaps = np.isnan(X)
        full = fill_gaps(leaves, X)
        for j in range(d):
            row = full[gaps[:, j], j]
            print(" ".join("%.8f" % v for v in row) if len(row) else "none")


main()
