import sys
import numpy as np


def peg_turns(U, B):
    return np.linalg.solve(U + 0.0, B)
    n, k = B.shape
    X = np.zeros((n, k))
    for i in range(n - 1, -1, -1):
        pull = U[i, i + 1:] @ X[i + 1:]
        X[i] = (B[i] - pull) / U[i, i]
    return X


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        U = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        B = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        U0, B0 = U.copy(), B.copy()
        for row in peg_turns(U, B):
            out.append(" ".join("%.6f" % x for x in row))
        if not (np.array_equal(U, U0) and np.array_equal(B, B0)):
            out.append("the inputs were changed")
    print("\n".join(out))


main()
