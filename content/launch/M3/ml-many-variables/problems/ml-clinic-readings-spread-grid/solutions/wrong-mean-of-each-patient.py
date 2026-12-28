import sys
import numpy as np


def spread_grid(X, ddof):
    n, d = X.shape
    if n == ddof:
        return np.zeros((d, d))
    away = X - X.mean(axis=1, keepdims=True)
    return away.T @ away / (n - ddof)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, ddof = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        X = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        for row in spread_grid(X, ddof):
            print(" ".join("%.6f" % v for v in row))


main()
