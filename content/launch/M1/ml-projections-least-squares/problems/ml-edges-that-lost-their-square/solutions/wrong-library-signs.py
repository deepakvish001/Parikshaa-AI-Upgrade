import sys
import numpy as np


def square_corners(A):
    m, n = A.shape
    Q = np.zeros((m, n))
    for j in range(n):
        rest = A[:, j].copy()
        for _ in range(2):
            shadows = Q[:, :j].T @ rest
            rest = rest - Q[:, :j] @ shadows
        Q[:, j] = rest / np.sqrt(rest @ rest)
    return np.linalg.qr(A)[0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        A = np.array(data[at:at + m * n], dtype=np.float64).reshape(m, n)
        at += m * n
        kept = A.copy()
        Q = square_corners(A)
        for row in np.asarray(Q).tolist():
            print(" ".join("%.15f" % v for v in row))
        if not np.array_equal(A, kept):
            print("the inputs were changed")


main()
