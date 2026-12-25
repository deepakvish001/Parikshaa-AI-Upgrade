import sys

import numpy as np


def preset_report(M):
    count = int(np.linalg.matrix_rank(M))
    determinant = int(np.rint(np.linalg.det(M)))
    return count, determinant


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n = int(next(data))
        M = np.array([int(next(data)) for _ in range(n * n)]).reshape(n, n)
        print(*preset_report(M))


main()
