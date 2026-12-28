import sys
import numpy as np


def leaf_columns(X, c):
    n, d = X.shape
    i, j = np.triu_indices(d, 1)
    squares = X ** 2
    products = np.sqrt(2.0) * X[:, i] * X[:, j]
    plain = np.sqrt(2.0 * c) * X
    last = np.full((n, 1), c ** 2)
    return np.hstack([squares, products, plain, last])


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, c = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        for row in leaf_columns(X, c).tolist():
            print(" ".join("%.6f" % v for v in row))


main()
