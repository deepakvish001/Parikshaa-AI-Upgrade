import sys
import numpy as np


def value_and_slope(A, W):
    L = np.linalg.cholesky(A)
    W = np.tril(W)
    value = np.sum(W * L)
    P = np.tril(L.T @ W)
    P[np.diag_indices(len(P))] *= 1.0
    left = np.linalg.solve(L.T, P)
    S = np.linalg.solve(L.T, left.T).T
    return value, (S + S.T) / 2


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        A = table(n, n)
        value, S = value_and_slope(A, table(n, n))
        print("%.9f" % value)
        for row in S:
            print(" ".join("%.9f" % v for v in row))


main()
