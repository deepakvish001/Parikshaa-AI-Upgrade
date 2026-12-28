import sys
import numpy as np


def fill_gaps(leaves, X):
    n, d = X.shape
    known = ~np.isnan(X)
    clean = np.where(known, X, 0.0)
    top = np.zeros((n, d))
    bottom = np.zeros((n, d))
    for tree in leaves.T:
        names, every = np.unique(leaves, return_inverse=True)
        every = every.reshape(leaves.shape)
        place = np.searchsorted(names, tree)
        for j in range(d):
            top[:, j] += np.bincount(every.ravel(), np.repeat(clean[:, j], leaves.shape[1]), len(names))[place]
            bottom[:, j] += np.bincount(every.ravel(), np.repeat(known[:, j], leaves.shape[1]), len(names))[place]
    count = known.sum(axis=0)
    plain = clean.sum(axis=0) / np.maximum(count, 1)
    near = np.divide(top, bottom, out=np.tile(plain, (n, 1)), where=bottom > 0)
    return np.where(known, X, near)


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
