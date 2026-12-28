import sys
import numpy as np


def recall(x, M, z):
    pass


def local(Q, K, V):
    pass


def infini(Q, K, V, beta, L):
    pass


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        H, n, d, m, L = [int(v) for v in rows[at].split()]
        beta = np.array(rows[at + 1].split(), dtype=np.float64)
        data = np.array([row.split() for row in rows[at + 2:at + 2 + H * n]], dtype=np.float64).reshape(H, n, 2 * d + m)
        at += 2 + H * n
        sizes, last, A = infini(data[:, :, :d], data[:, :, d:2 * d], data[:, :, 2 * d:], beta, L)
        for h in range(H):
            for row in [sizes[h], last[h]] + list(A[h]):
                print(" ".join("%.8f" % x for x in row))


main()
