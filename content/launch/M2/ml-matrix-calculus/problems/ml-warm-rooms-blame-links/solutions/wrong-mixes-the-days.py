import sys
import numpy as np


def score_and_slopes(A, B, C):
    X = np.linalg.solve(A, B.T).T
    Z = np.linalg.solve(A.T, C.T).T
    total = np.sum(C * X)
    GA = -np.outer(Z.sum(axis=0), X.sum(axis=0))
    GB = Z
    return total, GA, GB


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = np.array(data[at:at + rows * cols], dtype=np.float64).reshape(rows, cols)
        at += rows * cols
        return out
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        A = table(n, n)
        B = table(m, n)
        total, GA, GB = score_and_slopes(A, B, table(m, n))
        print("%.9f" % total)
        for row in GA:
            print(" ".join("%.9f" % v for v in row))
        for row in GB:
            print(" ".join("%.9f" % v for v in row))


main()
