import sys

import numpy as np


def cups_needed(A, B):
    return np.linalg.solve(A.T, B.T).T


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, k = int(next(data)), int(next(data))
        A = np.array([int(next(data)) for _ in range(n * n)]).reshape(n, n)
        B = np.array([int(next(data)) for _ in range(k * n)]).reshape(k, n)
        for row in cups_needed(A, B):
            print(" ".join("%.8f" % (round(float(v), 8) + 0.0) for v in row))


main()
