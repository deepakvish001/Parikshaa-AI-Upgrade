import sys

import numpy as np

MOD = 1000003


def walk_counts(xy, R, k):
    # TODO: your code here
    return np.zeros(len(xy), dtype=np.int64)


def main():
    # read the input, call walk_counts, print
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        n, R, k = int(next(data)), int(next(data)), int(next(data))
        xy = np.array([int(next(data)) for _ in range(2 * n)], dtype=np.int64).reshape(n, 2)
        print(*walk_counts(xy, R, k).tolist())


main()
