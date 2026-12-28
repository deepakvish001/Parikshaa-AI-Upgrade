import sys
import numpy as np


def ink_amounts(A, b):
    n = len(b)
    M = np.column_stack((A, b)).astype(np.float64)
    for c in range(n):
        p = c + int(np.argmax(np.abs(M[c:, c])))
        if p != c:
            M[[c, p], :n] = M[[p, c], :n]
        f = M[c + 1:, c] / M[c, c]
        M[c + 1:, c:] -= np.outer(f, M[c, c:])
    x = np.zeros(n)
    for i in range(n - 1, -1, -1):
        x[i] = (M[i, n] - M[i, i + 1:n] @ x[i + 1:]) / M[i, i]
    return x


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        A = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        b = np.array(data[at:at + n], dtype=np.float64)
        at += n
        A0, b0 = A.copy(), b.copy()
        print(" ".join("%.6f" % v for v in ink_amounts(A, b)))
        if not (np.array_equal(A, A0) and np.array_equal(b, b0)):
            print("the inputs were changed")


main()
