import sys
import numpy as np


def trace_and_slope(A, X, B, C):
    S = C @ A
    one = S @ X @ B
    return np.trace((A @ X @ B) @ (X.T @ C)), one + S.T @ X @ B.T


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        at += rows * cols
        return np.array(data[at - rows * cols:at], dtype=np.float64).reshape(rows, cols)

    for _ in range(int(data[0])):
        m, n, p = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        A, X, B, C = table(m, n), table(n, p), table(p, p), table(n, m)
        value, slope = trace_and_slope(A, X, B, C)
        print("%.9f" % value)
        for row in slope:
            print(" ".join("%.9f" % v for v in row))


main()
