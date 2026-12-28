import sys
import numpy as np


def patch_size(A):
    M = A.astype(np.float64)
    n = len(M)
    flat = 1e-9 * np.abs(M).max()
    sign, size = 1, 0.0
    for c in range(n):
        p = c + int(np.argmax(np.abs(M[c:, c])))
        if abs(M[p, c]) <= flat:
            return 0, 0.0
        if p != c:
            M[[c, p]] = M[[p, c]]
            sign = -sign
        if M[c, c] < 0:
            sign = -sign
        size = np.log(np.exp(size) * abs(M[c, c]))
        f = M[c + 1:, c] / M[c, c]
        M[c + 1:, c:] -= np.outer(f, M[c, c:])
    return sign, size


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        A = np.array(data[at:at + n * n], dtype=np.float64).reshape(n, n)
        at += n * n
        A0 = A.copy()
        sign, size = patch_size(A)
        print("%d %.6f" % (sign, size))
        if not np.array_equal(A, A0):
            print("the inputs were changed")


main()
