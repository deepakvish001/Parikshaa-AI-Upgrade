import sys

import numpy as np


def preset_report(M):
    count = len(M) if int(np.rint(np.linalg.det(M))) != 0 else len(M) - 1
    determinant = int(np.rint(np.linalg.det(M)))
    return count, determinant


def main():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n = int(next(data))
        M = np.array([int(next(data)) for _ in range(n * n)]).reshape(n, n)
        print(*preset_report(M))


main()
