import sys
import numpy as np


def value_and_slope(A, W):
    W = np.tril(W); n = len(A); e = 1e-5
    f = np.sum(W * np.linalg.cholesky(A)); S = np.zeros((n, n)); B = A.copy()
    for i in range(n):
        for j in range(i + 1):
            r = []
            for s in (e, -e):
                B[i, j] = B[j, i] = A[i, j] + s
                r.append(np.vdot(W, np.linalg.cholesky(B)))
            B[i, j] = B[j, i] = A[i, j]
            g = (r[0] - r[1]) / (2 * e)
            S[i, j] = S[j, i] = g if i == j else g / 2
    return f, S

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
