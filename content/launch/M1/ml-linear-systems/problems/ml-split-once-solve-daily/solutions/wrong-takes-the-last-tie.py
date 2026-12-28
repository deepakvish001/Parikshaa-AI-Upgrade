import sys
import numpy as np


def split(A):
    M = A.astype(np.float64)
    n = len(M)
    order = np.arange(n)
    for c in range(n):
        size = np.abs(M[c:, c])
        p = n - 1 - int(np.argmax(size[::-1] > size.max() - 1e-9))
        if p != c:
            M[[c, p]] = M[[p, c]]
            order[[c, p]] = order[[p, c]]
        M[c + 1:, c] /= M[c, c]
        M[c + 1:, c + 1:] -= np.outer(M[c + 1:, c], M[c, c + 1:])
    return order, np.tril(M, -1) + np.eye(n), np.triu(M)


def solve_days(order, L, U, B):
    X = B[order].astype(np.float64)
    n = len(X)
    for i in range(1, n):
        X[i] -= L[i, :i] @ X[:i]
    for i in range(n - 1, -1, -1):
        X[i] = (X[i] - U[i, i + 1:] @ X[i + 1:]) / U[i, i]
    return X


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        A = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        B = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        A0, B0 = A.copy(), B.copy()
        order, L, U = split(A)
        parts = [np.array(p) for p in (order, L, U)]
        X = solve_days(order, L, U, B)
        out.append(" ".join(str(int(i)) for i in order))
        for table in (np.tril(L, -1) + np.triu(U), X):
            for row in table:
                out.append(" ".join("%.6f" % v for v in row))
        same = [np.array_equal(p, q) for p, q in zip((A, B, order, L, U), [A0, B0] + parts)]
        if not all(same):
            out.append("the inputs were changed")
    print("\n".join(out))


main()
